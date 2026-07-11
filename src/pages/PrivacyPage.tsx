import React from "react";
import { useNavigate } from "react-router-dom";
import Seo from "../components/ui/Seo";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function PrivacyPage() {
  const navigate = useNavigate();

  const sections = [
    {
      title: "Verantwortliche Stelle",
      hint: "Diese Angaben werden vor Veröffentlichung der Website ergänzt und rechtlich geprüft.",
    },
    {
      title: "Zweck der Datenbearbeitung",
      hint: "Diese Angaben werden vor Veröffentlichung der Website ergänzt und rechtlich geprüft.",
    },
    {
      title: "Kontaktformular",
      hint: "Diese Angaben werden vor Veröffentlichung der Website ergänzt und rechtlich geprüft.",
    },
    {
      title: "Analyse-Tools",
      hint: "Diese Angaben werden vor Veröffentlichung der Website ergänzt und rechtlich geprüft.",
    },
    {
      title: "Ihre Rechte",
      hint: "Diese Angaben werden vor Veröffentlichung der Website ergänzt und rechtlich geprüft.",
    },
  ];

  return (
    <div className="bg-bone w-full min-h-screen py-12 md:py-20">
      <Seo
        title="Datenschutz – Sukarsan Kathirgamanathan"
        description="Informationen zur Datenverarbeitung gemäss revidiertem Schweizer Datenschutzgesetz (DSG)."
        canonicalPath="/datenschutz"
      />
      <Container className="max-w-2xl space-y-12">
        {/* 3.2 Seiteneinstieg */}
        <div className="text-left space-y-4">
          <SectionHeading
            eyebrow="Datenschutz"
            headline="Datenschutz"
            subheadline="Informationen zur Verarbeitung Ihrer Daten gemäss dem revidierten Schweizer Datenschutzgesetz (DSG)."
            isPageTitle={true}
            align="left"
          />
        </div>

        {/* Structured Sections */}
        <div className="space-y-10 pt-4">
          {sections.map((section) => (
            <div key={section.title} className="space-y-3">
              <h2 className="text-xl md:text-2xl font-heading font-medium text-ink">
                {section.title}
              </h2>
              <div className="p-5 bg-stone/30 border border-stone/50 rounded-lg">
                <p className="text-sm font-body italic text-ink/60">
                  {section.hint}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 3.3 Gemeinsames Layout - Hinweis-Block */}
        <Card className="bg-stone border border-stone/50 rounded-xl p-8 text-center space-y-6 shadow-none mt-12">
          <p className="text-base font-body text-ink/80 leading-relaxed max-w-md mx-auto">
            Fragen zum Datenschutz oder zu diesen Angaben beantworten wir gerne direkt.
          </p>
          <div>
            <Button
              variant="secondary"
              onClick={() => navigate("/kontakt")}
            >
              Kontakt aufnehmen
            </Button>
          </div>
        </Card>
      </Container>
    </div>
  );
}

