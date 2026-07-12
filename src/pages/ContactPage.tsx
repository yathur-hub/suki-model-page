import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Seo from "../components/ui/Seo";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import FormField from "../components/ui/FormField";
import Button from "../components/ui/Button";

interface ContactFormData {
  name: string;
  company: string;
  email: string;
  phone: string;
  requestType: string;
  projectType: string;
  prodDate: string;
  prodLocation: string;
  duration: string;
  media: string;
  usageDuration: string;
  geoUsage: string;
  exclusivity: string;
  budget: string;
  message: string;
  privacy: boolean;
}

const initialFormState: ContactFormData = {
  name: "",
  company: "",
  email: "",
  phone: "",
  requestType: "",
  projectType: "",
  prodDate: "",
  prodLocation: "",
  duration: "",
  media: "",
  usageDuration: "",
  geoUsage: "",
  exclusivity: "",
  budget: "",
  message: "",
  privacy: false,
};

// TODO: An echten Formular-Endpunkt anbinden (z. B. Formspree, EmailJS oder ein eigenes Backend).
// Aktuell simuliert diese Funktion einen erfolgreichen Versand nach clientseitig
// erfolgreicher Validierung, damit UI-Fluss und Erfolgsmeldung testbar sind.
async function submitContactForm(data: ContactFormData, file: File | null): Promise<{ success: boolean }> {
  await new Promise((resolve) => setTimeout(resolve, 800));
  return { success: true };
}

export default function ContactPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState<ContactFormData>(initialFormState);

  useEffect(() => {
    if (location.state) {
      const state = location.state as { projectType?: string; message?: string };
      setFormData((prev) => ({
        ...prev,
        projectType: state.projectType || prev.projectType,
        message: state.message || prev.message,
      }));
    }
  }, [location.state]);

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  
  // File Upload State
  const [file, setFile] = useState<File | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  // Form Submission State
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    const newErrors: Partial<Record<keyof ContactFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = "Bitte füllen Sie dieses Feld aus.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Bitte füllen Sie dieses Feld aus.";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Bitte geben Sie eine gültige E-Mail-Adresse ein.";
      }
    }

    if (!formData.requestType) {
      newErrors.requestType = "Bitte füllen Sie dieses Feld aus.";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Bitte füllen Sie dieses Feld aus.";
    }

    if (!formData.privacy) {
      newErrors.privacy = "Bitte bestätigen Sie die Datenschutzerklärung, um fortzufahren.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
      if (checked && errors[name as keyof ContactFormData]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
      if (value && errors[name as keyof ContactFormData]) {
        setErrors((prev) => ({ ...prev, [name]: undefined }));
      }
    }
  };

  // Drag & Drop / File Change Handlers
  const validateAndSetFile = (selectedFile: File) => {
    const allowedTypes = ["application/pdf", "image/jpeg", "image/jpg", "image/png"];
    const maxSizeBytes = 10 * 1024 * 1024; // 10MB
    
    const fileExt = selectedFile.name.split(".").pop()?.toLowerCase();
    const isValidType = allowedTypes.includes(selectedFile.type) || ["pdf", "jpg", "jpeg", "png"].includes(fileExt || "");
    const isValidSize = selectedFile.size <= maxSizeBytes;

    if (isValidType && isValidSize) {
      setFile(selectedFile);
      setFileName(selectedFile.name);
      setFileError(null);
    } else {
      setFile(null);
      setFileName(null);
      setFileError("Datei konnte nicht hochgeladen werden. Bitte Format und Grösse prüfen.");
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const removeFile = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFile(null);
    setFileName(null);
    setFileError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const isValid = validateForm();
    if (!isValid) {
      // Scroll to first error for accessibility
      const firstErrorKey = Object.keys(errors)[0];
      if (firstErrorKey) {
        document.getElementById(firstErrorKey)?.focus();
      }
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await submitContactForm(formData, file);
      if (response.success) {
        setIsSuccess(true);
        setFormData(initialFormState);
        setFile(null);
        setFileName(null);
      } else {
        setSubmitError("Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder senden Sie Ihre Angaben direkt per E-Mail.");
      }
    } catch (err) {
      setSubmitError("Die Anfrage konnte nicht gesendet werden. Bitte versuchen Sie es erneut oder senden Sie Ihre Angaben direkt per E-Mail.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Base input styling classes
  const getInputClass = (hasError: boolean | undefined) =>
    `bg-transparent border ${
      hasError
        ? "border-caramel focus:border-caramel focus:ring-caramel text-caramel placeholder:text-caramel/45"
        : "border-taupe focus:border-umber focus:ring-umber text-ink placeholder:text-ink/45"
    } rounded-md px-4 py-2.5 font-body text-base w-full focus:outline-none focus:ring-1 transition-all duration-200`;

  return (
    <div className="bg-bone w-full min-h-screen py-12 md:py-20">
      <Seo
        title="Kontakt & Booking – Sukarsan Kathirgamanathan"
        description="Verfügbarkeit anfragen: Direkter Kontakt für Buchungen, Castings und Projektanfragen."
        canonicalPath="/kontakt"
      />
      <Container className="max-w-3xl">
        
        {/* 3.1 Seiteneinstieg */}
        <div className="text-center space-y-4 mb-12">
          <SectionHeading
            eyebrow="Anfrage"
            headline="Verfügbarkeit anfragen"
            subheadline="Für Buchungsanfragen, Castings oder allgemeine Fragen einfach das Formular ausfüllen. Rückmeldung erfolgt direkt und zeitnah."
            isPageTitle={true}
            align="center"
          />
          <p className="text-xs font-body text-ink/80 max-w-xl mx-auto leading-relaxed">
            Alle Angaben helfen, die Anfrage schneller und passender zu beantworten. Pflichtfelder sind markiert; die übrigen Angaben sind optional, aber hilfreich.
          </p>
        </div>

        {isSuccess ? (
          /* 3.7 Erfolgsmeldung */
          <div className="bg-stone/20 border border-stone/50 rounded-xl p-10 text-center space-y-6 max-w-2xl mx-auto animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-umber/10 text-umber flex items-center justify-center mx-auto mb-4">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            
            <h2 className="text-2xl font-heading font-medium text-ink">
              Vielen Dank für Ihre Anfrage.
            </h2>
            <p className="text-base font-body text-ink/80 max-w-md mx-auto leading-relaxed">
              Sie erhalten so bald wie möglich eine persönliche Rückmeldung.
            </p>
            
            <div className="pt-4">
              <Button variant="secondary" onClick={() => navigate("/")}>
                Zurück zur Startseite
              </Button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-8 bg-bone border border-taupe/30 p-6 md:p-10 rounded-xl">
            
            {/* 3.6 Sende-Fehlermeldung */}
            {submitError && (
              <div className="bg-caramel/10 border border-caramel/50 rounded-lg p-4 text-sm font-body text-caramel leading-relaxed">
                {submitError}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-5">
              
              {/* 1. Name */}
              <FormField label="Name" required error={errors.name} id="name">
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleInputChange}
                  className={getInputClass(errors.name)}
                  placeholder="Vor- und Nachname"
                  aria-invalid={!!errors.name}
                  aria-required="true"
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
              </FormField>

              {/* 2. Unternehmen oder Agentur */}
              <FormField label="Unternehmen oder Agentur" id="company">
                <input
                  id="company"
                  name="company"
                  type="text"
                  value={formData.company}
                  onChange={handleInputChange}
                  className={getInputClass(false)}
                  placeholder="Firma oder Agentur (optional)"
                />
              </FormField>

              {/* 3. E-Mail */}
              <FormField label="E-Mail" required error={errors.email} id="email">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={getInputClass(errors.email)}
                  placeholder="Für die Rückmeldung"
                  aria-invalid={!!errors.email}
                  aria-required="true"
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
              </FormField>

              {/* 4. Telefonnummer */}
              <FormField label="Telefonnummer" id="phone">
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className={getInputClass(false)}
                  placeholder="Optional, für Rückfragen"
                />
              </FormField>

              {/* 5. Art der Anfrage */}
              <div className="md:col-span-2">
                <FormField label="Art der Anfrage" required error={errors.requestType} id="requestType">
                  <select
                    id="requestType"
                    name="requestType"
                    value={formData.requestType}
                    onChange={handleInputChange}
                    className={getInputClass(errors.requestType)}
                    aria-invalid={!!errors.requestType}
                    aria-required="true"
                    aria-describedby={errors.requestType ? "requestType-error" : undefined}
                  >
                    <option value="">Bitte wählen Sie eine Option</option>
                    <option value="Modeling">Modeling</option>
                    <option value="Content Creation">Content Creation</option>
                    <option value="UGC">UGC</option>
                    <option value="Brand Partnership">Brand Partnership</option>
                    <option value="Agentur- oder Casting-Anfrage">Agentur- oder Casting-Anfrage</option>
                    <option value="Testshooting">Testshooting</option>
                    <option value="Sonstiges">Sonstiges</option>
                  </select>
                </FormField>
              </div>

              {/* 6. Projektart */}
              <div className="md:col-span-2">
                <FormField label="Projektart" id="projectType">
                  <input
                    id="projectType"
                    name="projectType"
                    type="text"
                    value={formData.projectType}
                    onChange={handleInputChange}
                    className={getInputClass(false)}
                    placeholder="z. B. Commercial, Fashion, E-Commerce"
                  />
                </FormField>
              </div>

              {/* 7. Produktionsdatum */}
              <FormField label="Produktionsdatum" id="prodDate">
                <input
                  id="prodDate"
                  name="prodDate"
                  type="date"
                  value={formData.prodDate}
                  onChange={handleInputChange}
                  className={getInputClass(false)}
                  placeholder="Geplantes oder gewünschtes Datum"
                />
              </FormField>

              {/* 8. Produktionsort */}
              <FormField label="Produktionsort" id="prodLocation">
                <input
                  id="prodLocation"
                  name="prodLocation"
                  type="text"
                  value={formData.prodLocation}
                  onChange={handleInputChange}
                  className={getInputClass(false)}
                  placeholder="Ort oder Region"
                />
              </FormField>

              {/* 9. Einsatzdauer */}
              <FormField label="Einsatzdauer" id="duration">
                <input
                  id="duration"
                  name="duration"
                  type="text"
                  value={formData.duration}
                  onChange={handleInputChange}
                  className={getInputClass(false)}
                  placeholder="z. B. Halbtag, Ganztag, mehrtägig"
                />
              </FormField>

              {/* 12. Geografische Nutzung */}
              <FormField label="Geografische Nutzung" id="geoUsage">
                <input
                  id="geoUsage"
                  name="geoUsage"
                  type="text"
                  value={formData.geoUsage}
                  onChange={handleInputChange}
                  className={getInputClass(false)}
                  placeholder="z. B. Schweiz, DACH, weltweit"
                />
              </FormField>

              {/* 13. Exklusivität */}
              <FormField label="Exklusivität" id="exclusivity">
                <select
                  id="exclusivity"
                  name="exclusivity"
                  value={formData.exclusivity}
                  onChange={handleInputChange}
                  className={getInputClass(false)}
                >
                  <option value="">Bitte wählen (optional)</option>
                  <option value="Ja">Ja (Exklusivität gewünscht)</option>
                  <option value="Nein">Nein</option>
                </select>
              </FormField>

              {/* 14. Budgetrahmen */}
              <FormField label="Budgetrahmen" id="budget">
                <input
                  id="budget"
                  name="budget"
                  type="text"
                  value={formData.budget}
                  onChange={handleInputChange}
                  className={getInputClass(false)}
                  placeholder="Optional – hilft bei der Einschätzung"
                />
              </FormField>

              {/* 10. Medien und Kanäle */}
              <div className="md:col-span-2">
                <FormField label="Medien und Kanäle" id="media">
                  <input
                    id="media"
                    name="media"
                    type="text"
                    value={formData.media}
                    onChange={handleInputChange}
                    className={getInputClass(false)}
                    placeholder="z. B. Social Media, Print, Web"
                  />
                </FormField>
              </div>

              {/* 11. Nutzungsdauer */}
              <div className="md:col-span-2">
                <FormField label="Nutzungsdauer" id="usageDuration">
                  <input
                    id="usageDuration"
                    name="usageDuration"
                    type="text"
                    value={formData.usageDuration}
                    onChange={handleInputChange}
                    className={getInputClass(false)}
                    placeholder="Gewünschter Zeitraum der Bildnutzung"
                  />
                </FormField>
              </div>

              {/* 15. Nachricht */}
              <div className="md:col-span-2">
                <FormField label="Nachricht" required error={errors.message} id="message">
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`${getInputClass(errors.message)} resize-none`}
                    placeholder="Kurze Beschreibung des Projekts"
                    aria-invalid={!!errors.message}
                    aria-required="true"
                    aria-describedby={errors.message ? "message-error" : undefined}
                  />
                </FormField>
              </div>

              {/* 16. Datei-Upload (Drag & Drop) */}
              <div className="md:col-span-2">
                <FormField label="Briefing, Moodboard oder Referenzmaterial" id="file-upload">
                  <div
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                    className={`relative flex flex-col items-center justify-center border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 cursor-pointer ${
                      dragActive
                        ? "border-umber bg-stone/20"
                        : fileError
                        ? "border-caramel bg-caramel/5"
                        : "border-taupe/60 bg-stone/5 hover:bg-stone/10"
                    }`}
                  >
                    <input
                      id="file-upload"
                      type="file"
                      className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                      accept=".pdf,image/jpeg,image/jpg,image/png"
                      onChange={handleFileChange}
                    />
                    
                    <div className="space-y-3 pointer-events-none">
                      <div className={`mx-auto w-10 h-10 rounded-full flex items-center justify-center ${fileError ? "bg-caramel/10 text-caramel" : "bg-taupe/15 text-umber"}`}>
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="20"
                          height="20"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                          <polyline points="17 8 12 3 7 8"></polyline>
                          <line x1="12" y1="3" x2="12" y2="15"></line>
                        </svg>
                      </div>

                      {fileName ? (
                        <div className="text-sm font-body font-medium text-ink flex items-center justify-center gap-2">
                          <span>Datei hochgeladen: {fileName}</span>
                          <button
                            onClick={removeFile}
                            className="pointer-events-auto text-caramel hover:text-umber p-1 rounded-full hover:bg-taupe/20 transition-colors"
                            aria-label="Datei entfernen"
                          >
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="14"
                              height="14"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <line x1="18" y1="6" x2="6" y2="18"></line>
                              <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                          </button>
                        </div>
                      ) : (
                        <p className="text-sm font-body text-ink/75">
                          Datei hierher ziehen oder auswählen (PDF, JPG, PNG &ndash; max. 10 MB)
                        </p>
                      )}
                    </div>
                  </div>

                  {fileError && (
                    <p className="text-xs font-body text-caramel mt-2 leading-normal">
                      {fileError}
                    </p>
                  )}
                </FormField>
              </div>

              {/* 17. Datenschutzbestätigung */}
              <div className="md:col-span-2 pt-2">
                <div className="flex items-start gap-3">
                  <input
                    id="privacy"
                    name="privacy"
                    type="checkbox"
                    checked={formData.privacy}
                    onChange={handleInputChange}
                    className={`mt-1 h-4.5 w-4.5 rounded border ${
                      errors.privacy ? "border-caramel focus:ring-caramel text-caramel" : "border-taupe focus:ring-umber text-umber"
                    } bg-transparent focus:outline-none focus:ring-1 cursor-pointer transition-colors duration-150`}
                    aria-invalid={!!errors.privacy}
                  />
                  <label htmlFor="privacy" className="text-sm font-body text-ink/85 leading-normal cursor-pointer select-none">
                    Ich habe die{" "}
                    <Link
                      to="/datenschutz"
                      className="text-umber hover:text-caramel underline underline-offset-2 transition-colors font-medium"
                    >
                      Datenschutzerklärung
                    </Link>{" "}
                    gelesen und bin mit der Verarbeitung meiner Angaben zur Bearbeitung dieser Anfrage einverstanden.
                    <span className="text-caramel ml-1" title="Pflichtfeld">*</span>
                  </label>
                </div>
                {errors.privacy && (
                  <p className="text-xs font-body text-caramel mt-2 leading-normal">
                    {errors.privacy}
                  </p>
                )}
              </div>

            </div>

            {/* Submit Button */}
            <div className="pt-6 border-t border-stone/30 flex justify-end">
              <Button
                type="submit"
                variant="primary"
                disabled={isSubmitting}
                className="w-full sm:w-auto px-8 py-3.5 text-base"
              >
                {isSubmitting ? "Wird gesendet..." : "Verfügbarkeit anfragen"}
              </Button>
            </div>
            
            {/* 3.9 Alternative Kontaktmöglichkeit (Platz für alternative Kontaktmöglichkeit, sobald bestätigt) */}
            {/*
              <div className="pt-4 text-center text-sm font-body text-ink/70">
                <p>Oder direkt per E-Mail kontaktieren: kontakt@example.com</p>
              </div>
            */}

          </form>
        )}
      </Container>
    </div>
  );
}
