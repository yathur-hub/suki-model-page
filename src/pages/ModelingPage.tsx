import React from "react";
import { useNavigate } from "react-router-dom";
import Seo from "../components/ui/Seo";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";
import ServiceRow from "../components/sections/ServiceRow";

export default function ModelingPage() {
  const navigate = useNavigate();

  const steps = [
    {
      number: "01",
      text: "Anfrage über das Kontaktformular mit Projektdetails.",
    },
    {
      number: "02",
      text: "Kurze Rückmeldung zu Verfügbarkeit und weiterem Vorgehen.",
    },
    {
      number: "03",
      text: "Abstimmung von Termin, Location und Nutzungsrechten.",
    },
    {
      number: "04",
      text: "Produktion vor Ort oder im Studio.",
    },
  ];

  return (
    <div className="bg-bone w-full min-h-screen">
      <Seo
        title="Modeling – Commercial, Fashion & E-Commerce | Sukarsan Kathirgamanathan"
        description="Verfügbar für Commercial-, Fashion- und E-Commerce-Produktionen in der Schweiz. Jetzt Projekt besprechen."
        canonicalPath="/modeling"
      />
      {/* 3.1 Seiteneinstieg */}
      <section className="py-12 md:py-20 bg-bone">
        <Container>
          <div className="text-center space-y-4">
            <SectionHeading
              eyebrow="Leistungen"
              headline="Modeling"
              subheadline="Sukarsan ist verfügbar für Foto-Produktionen in den folgenden Bereichen. Umfang, Ablauf und Nutzungsrechte werden pro Projekt individuell besprochen."
              isPageTitle={true}
              align="center"
            />
          </div>
        </Container>
      </section>

      {/* 3.2 Einsatzbereiche (Zebra-Layout via ServiceRow component) */}
      <section className="py-8 md:py-16 bg-bone border-t border-stone/30">
        <Container className="space-y-4">
          <ServiceRow
            imageKey="portrait-commercial-01"
            title="Commercial & Lifestyle"
            description="Natürliche, glaubwürdige Präsenz für Werbe- und Lifestyle-Aufnahmen – im Studio oder vor Ort. Geeignet für Dienstleistungs-, Konsumgüter- und Lifestyle-Kampagnen."
            imageRight={false}
          />
          <ServiceRow
            imageKey="fashion-studio-headwrap-01"
            title="Fashion & Editorial"
            description="Ruhiges, editoriales Posing für Fashion-Produktionen und modisch anspruchsvolle Strecken. Das Portfolio zeigt Wandelbarkeit zwischen urbanem und klassischem Styling."
            imageRight={true}
          />
          <ServiceRow
            imageKey="fashion-studio-back-01"
            title="E-Commerce & Katalog"
            description="Mehrwinkel-fähig für Produkt- und Kollektionsaufnahmen: Front-, Seiten- und Rückenansicht in konsistenter Qualität &ndash; zentral für Webshop- und Katalogproduktionen."
            imageRight={false}
          />
          <ServiceRow
            imageKey="outdoor-pferd-urban-01"
            title="Outdoor & Lifestyle"
            description="Natürliche Ausstrahlung im Aussenraum, auch mit Tierbezug. Geeignet für Lifestyle-, Tourismus- und Naturbezug-Kampagnen."
            imageRight={true}
          />
        </Container>
      </section>

      {/* 3.3 Ablauf einer Anfrage */}
      <section className="py-16 md:py-24 bg-bone border-t border-stone/30">
        <Container className="space-y-12">
          <SectionHeading
            eyebrow="Workflow"
            headline="Ablauf einer Anfrage"
            align="center"
          />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {steps.map((step) => (
              <Card key={step.number} className="flex flex-col justify-between items-start min-h-[180px] p-6 hover:translate-y-[-2px] transition-transform duration-300">
                <span className="text-2xl md:text-3xl font-heading font-medium text-umber">
                  {step.number}
                </span>
                <p className="text-sm font-body text-ink/80 leading-relaxed mt-6">
                  {step.text}
                </p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* 3.4 Weitere Projektarten */}
      <section className="py-16 md:py-20 bg-stone">
        <Container>
          <div className="max-w-2xl mx-auto text-center space-y-4">
            <h2 className="text-xl md:text-2xl font-heading font-medium text-ink">
              Weitere Projektarten
            </h2>
            <p className="text-base font-body text-ink/80 leading-[1.6]">
              Für Projektarten ausserhalb der oben genannten Bereiche gerne direkt anfragen – eine individuelle Einschätzung erfolgt nach Sichtung des Projektbriefings.
            </p>
          </div>
        </Container>
      </section>

      {/* 3.5 Abschluss-CTA */}
      <section className="py-16 md:py-24 bg-bone">
        <Container>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button
              variant="primary"
              onClick={() => navigate("/kontakt")}
              className="w-full sm:w-auto"
            >
              Projekt besprechen
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate("/portfolio")}
              className="w-full sm:w-auto"
            >
              Portfolio ansehen
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
