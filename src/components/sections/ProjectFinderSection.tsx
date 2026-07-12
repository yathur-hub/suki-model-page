import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Container from "../ui/Container";
import { getImageByKey } from "../../assets/images/imageManifest";
import { usePrefersReducedMotion } from "../layout/PageTransition";
import { ScrollReveal, ScrollRevealContainer, ScrollRevealItem } from "../ui/ScrollReveal";

type CategoryKey = "commercial" | "fashion" | "outdoor";

interface CategoryOption {
  key: CategoryKey;
  label: string;
  description: string;
  imageKey: string;
  handoffValue: "Commercial & Lifestyle" | "Fashion & Editorial" | "Outdoor & Lifestyle";
}

const CATEGORIES: CategoryOption[] = [
  {
    key: "commercial",
    label: "Commercial & Lifestyle",
    description: "Ruhige, natürliche Aufnahmen für Commercial- und Lifestyle-Produktionen.",
    imageKey: "lifestyle-interieur-05",
    handoffValue: "Commercial & Lifestyle",
  },
  {
    key: "fashion",
    label: "Fashion & Editorial",
    description: "Studio-Aufnahmen mit klarer Bildsprache und wechselnden Looks.",
    imageKey: "fashion-studio-leo-01",
    handoffValue: "Fashion & Editorial",
  },
  {
    key: "outdoor",
    label: "Outdoor & Lifestyle",
    description: "Natürliche Aufnahmen im Aussenraum, mit ruhiger, erdverbundener Ausstrahlung.",
    imageKey: "outdoor-pferd-02",
    handoffValue: "Outdoor & Lifestyle",
  },
];

export const ProjectFinderSection: React.FC = () => {
  const navigate = useNavigate();
  const prefersReduced = usePrefersReducedMotion();

  const [selectedCategory, setSelectedCategory] = useState<CategoryKey | null>(null);
  const [hoveredCategory, setHoveredCategory] = useState<CategoryKey | null>(null);
  const [focusedCategory, setFocusedCategory] = useState<CategoryKey | null>(null);
  const [message, setMessage] = useState<string>("");

  // Determine active background image based on user interaction
  const activeCategory = hoveredCategory || selectedCategory || focusedCategory;

  const handleStartRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCategory) return;

    const chosenCat = CATEGORIES.find((cat) => cat.key === selectedCategory);
    if (!chosenCat) return;

    // Navigate to contact form with prepopulated states
    navigate("/kontakt", {
      state: {
        projectType: chosenCat.handoffValue,
        message: message.trim() ? message.trim() : undefined,
      },
    });
  };

  return (
    <div className="w-full flex flex-col bg-bone">
      {/* Outer wrapper: randlos (full width) */}
      <section 
        className="relative w-full bg-[#1E1815] py-16 md:py-24 min-h-[720px] md:min-h-[640px] flex items-center overflow-hidden"
        style={{ contentVisibility: "auto" }}
      >
        {/* Background images layers with pure opacity transitions */}
        {CATEGORIES.map((cat) => {
          const img = getImageByKey(cat.imageKey);
          const isLayerActive = activeCategory === cat.key;
          return (
            <img
              key={cat.key}
              src={img.src}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                opacity: isLayerActive ? 1 : 0,
                transitionProperty: "opacity",
                transitionDuration: prefersReduced ? "0ms" : "400ms",
                transitionTimingFunction: "ease-out",
                zIndex: 1,
              }}
            />
          );
        })}

        {/* Semi-transparent Ink overlay (rgba(30,24,21,0.55)) */}
        <div 
          className="absolute inset-0 bg-[#1E1815]/55" 
          style={{ zIndex: 2 }}
          aria-hidden="true"
        />

        {/* Content Container */}
        <div className="relative w-full z-10 py-4">
          <Container className="max-w-4xl text-bone">
            
            {/* Header / Textlicher Einstieg */}
            <ScrollReveal variant="fade-up" duration={0.6}>
              <div className="max-w-2xl space-y-3 mb-10 md:mb-12">
                <span className="text-xs font-body font-medium tracking-[0.1em] uppercase text-bone/70 block">
                  Projekt-Finder
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-medium text-bone leading-tight">
                  In zwei Schritten zur passenden Anfrage.
                </h2>
                <p className="text-sm md:text-base font-body font-normal text-bone/85 leading-relaxed">
                  Projektart auswählen, optional kurz beschreiben &ndash; der Rest ist im Anfrageformular in einer Minute erledigt.
                </p>
              </div>
            </ScrollReveal>

            {/* Step 1: Category Selection */}
            <div className="space-y-4 mb-10">
              <ScrollReveal variant="fade-up" duration={0.6}>
                <h3 className="text-xs font-body font-medium uppercase tracking-[0.08em] text-bone/70">
                  Schritt 1 &mdash; Welche Art von Projekt?
                </h3>
              </ScrollReveal>
              
              <ScrollRevealContainer
                staggerDelay={0.08}
                className="grid grid-cols-1 md:grid-cols-3 gap-4"
              >
                {CATEGORIES.map((cat) => {
                  const img = getImageByKey(cat.imageKey);
                  const isSelected = selectedCategory === cat.key;
                  
                  return (
                    <ScrollRevealItem key={cat.key} variant="scale" duration={0.6}>
                      <button
                        type="button"
                        onClick={() => setSelectedCategory(cat.key)}
                        onMouseEnter={() => setHoveredCategory(cat.key)}
                        onMouseLeave={() => setHoveredCategory(null)}
                        onFocus={() => setFocusedCategory(cat.key)}
                        onBlur={() => setFocusedCategory(null)}
                        aria-pressed={isSelected}
                        className={`group relative overflow-hidden rounded-xl aspect-[4/5] text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone w-full ${
                          isSelected
                            ? "border-2 border-[#6C473A] ring-1 ring-[#6C473A]"
                            : "border border-bone/30 hover:border-bone/70"
                        }`}
                      >
                        {/* Card Thumbnail */}
                        <img
                          src={img.src}
                          alt={img.alt}
                          loading="lazy"
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {/* Dark overlay with opacity on hover */}
                        <div className="absolute inset-0 bg-[#1E1815]/25 transition-colors duration-300 group-hover:bg-[#1E1815]/40" />
                        {/* Bottom gradient fade for text legibility */}
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1E1815]/90 via-[#1E1815]/40 to-transparent" />
                        
                        {/* Label & Description */}
                        <div className="absolute inset-0 p-5 flex flex-col justify-end text-bone space-y-2 z-10">
                          <span className="font-heading font-medium text-lg leading-tight">
                            {cat.label}
                          </span>
                          <p className="font-body text-xs text-bone/80 leading-snug">
                            {cat.description}
                          </p>
                        </div>
                      </button>
                    </ScrollRevealItem>
                  );
                })}
              </ScrollRevealContainer>
            </div>

            {/* Step 2: Description and Submit */}
            <ScrollReveal variant="fade-up" duration={0.7} className="space-y-4 pt-4 border-t border-bone/20">
              <h3 className="text-xs font-body font-medium uppercase tracking-[0.08em] text-bone/70">
                Schritt 2 &mdash; Kurz beschreiben (optional)
              </h3>
              
              <div className="space-y-5 max-w-2xl">
                <div>
                  <input
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="z. B. Lookbook für Frühjahrskollektion, geplant für März"
                    className="w-full bg-[#1E1815]/40 border border-bone/40 focus:border-bone focus:ring-1 focus:ring-bone rounded-md px-4 py-3 text-bone font-body text-base placeholder:text-bone/50 focus:outline-none transition-all"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center gap-5 pt-1">
                  <div className="flex flex-col">
                    <button
                      type="submit"
                      disabled={!selectedCategory}
                      onClick={handleStartRequest}
                      className={`px-8 py-3.5 rounded-md font-heading font-medium text-base transition-all duration-200 ${
                        selectedCategory
                          ? "bg-bone text-[#1E1815] hover:bg-bone/90 cursor-pointer"
                          : "bg-bone/50 text-[#1E1815]/70 opacity-50 cursor-not-allowed"
                      }`}
                    >
                      Anfrage starten
                    </button>
                    {!selectedCategory && (
                      <span className="text-bone/70 text-sm mt-1.5" aria-live="polite">
                        Bitte zuerst eine Projektart auswählen.
                      </span>
                    )}
                  </div>
                  
                  <Link
                    to="/kontakt"
                    className="font-body text-base text-bone/90 hover:text-bone hover:underline transition-all underline-offset-4 pt-1 sm:pt-0 self-start sm:self-center"
                  >
                    Direkt zum vollständigen Formular
                  </Link>
                </div>
              </div>
            </ScrollReveal>

          </Container>
        </div>
      </section>

      {/* Unauffälliger Hinweistext direkt unterhalb der Sektion (auf normalem bg-bone) */}
      <div className="w-full bg-bone py-6 border-b border-taupe/20">
        <p className="font-body text-sm text-ink/70 text-center px-5">
          Der Projekt-Finder ersetzt kein persönliches Gespräch &ndash; bei Fragen jederzeit direkt über das Formular melden.
        </p>
      </div>
    </div>
  );
};

export default ProjectFinderSection;
