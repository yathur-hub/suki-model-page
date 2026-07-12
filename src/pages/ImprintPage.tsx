import React from "react";
import { useNavigate } from "react-router-dom";
import Seo from "../components/ui/Seo";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function ImprintPage() {
  const navigate = useNavigate();

  return (
    <div className="bg-bone w-full min-h-screen py-12 md:py-20">
      <Seo
        title="Impressum – Sukarsan Kathirgamanathan"
        description="Rechtliche Angaben gemäss Schweizer Recht."
        canonicalPath="/impressum"
      />
      <Container className="max-w-2xl space-y-12">
        {/* Seiteneinstieg */}
        <div className="text-left space-y-4">
          <SectionHeading
            eyebrow="Rechtliches"
            headline="Impressum"
            subheadline="Angaben gemäss den rechtlichen Anforderungen in der Schweiz."
            isPageTitle={true}
            align="left"
          />
        </div>

        {/* Structured Legal Content */}
        <div className="space-y-10 pt-4 text-ink">
          
          <div className="space-y-4">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              Verantwortlich für den Inhalt dieser Website
            </h2>
            <div className="font-body text-base text-ink/80 leading-relaxed space-y-1">
              <p className="font-medium text-ink">Sukarsan Kathirgamanathan</p>
              <p>Wabernstrasse 63</p>
              <p>3007 Bern</p>
              <p>Schweiz</p>
              <div className="pt-2">
                <p>E-Mail: <a href="mailto:info@sugarsan.ch" className="text-caramel hover:underline">info@sugarsan.ch</a></p>
                <p>Telefon: <a href="tel:+41786328590" className="text-caramel hover:underline">+41 78 632 85 90</a></p>
              </div>
            </div>
          </div>

          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              Programmierung, Gestaltung und technische Umsetzung
            </h2>
            <div className="font-body text-base text-ink/80 leading-relaxed space-y-1">
              <p className="font-medium text-ink">performanceboost</p>
              <p>Yathur Nathan</p>
              <div className="pt-2">
                <p>E-Mail: <a href="mailto:yathur@performanceboost.ch" className="text-caramel hover:underline">yathur@performanceboost.ch</a></p>
                <p>Telefon: <a href="tel:+41786754097" className="text-caramel hover:underline">+41 78 675 40 97</a></p>
                <p>Website: <a href="https://performanceboost.ch" target="_blank" rel="noopener noreferrer" className="text-caramel hover:underline">https://performanceboost.ch</a></p>
              </div>
            </div>
          </div>

          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              Haftungsausschluss
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die Inhalte dieser Website wurden mit grösstmöglicher Sorgfalt erstellt. Dennoch kann keine Gewähr für die Vollständigkeit, Richtigkeit, Aktualität oder jederzeitige Verfügbarkeit der bereitgestellten Informationen übernommen werden.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Haftungsansprüche gegen Sukarsan Kathirgamanathan wegen Schäden materieller oder immaterieller Art, die aus dem Zugriff auf diese Website, ihrer Nutzung oder Nichtnutzung, dem Missbrauch der Verbindung oder technischen Störungen entstehen, werden ausgeschlossen, soweit gesetzlich zulässig.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Sukarsan Kathirgamanathan behält sich vor, Inhalte dieser Website jederzeit und ohne vorherige Ankündigung zu ändern, zu ergänzen oder zu entfernen.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              Externe Links
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Diese Website kann Links zu externen Websites Dritter enthalten. Auf deren Inhalte und Datenschutzpraktiken besteht kein Einfluss. Für die Inhalte der verlinkten Websites sind ausschliesslich deren Betreiber verantwortlich.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Zum Zeitpunkt der Verlinkung waren keine rechtswidrigen Inhalte erkennbar. Eine permanente inhaltliche Kontrolle externer Websites ist ohne konkrete Hinweise auf eine Rechtsverletzung nicht zumutbar.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              Urheberrechte
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die auf dieser Website veröffentlichten Inhalte, Bilder, Fotografien, Grafiken, Logos, Texte und sonstigen Werke unterliegen dem schweizerischen Urheberrecht sowie gegebenenfalls weiteren Schutzrechten.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die Verwendung, Bearbeitung, Vervielfältigung, Verbreitung oder Veröffentlichung von Inhalten dieser Website ist nur mit vorheriger schriftlicher Zustimmung der jeweiligen Rechteinhaber zulässig.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Downloads und Kopien dürfen ausschliesslich für private, nicht kommerzielle Zwecke verwendet werden, sofern nicht ausdrücklich etwas anderes vereinbart wurde.
            </p>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Die Rechte an abgebildeten Fotografien können neben Sukarsan Kathirgamanathan auch bei den jeweils beteiligten Fotografen, Produktionsunternehmen, Auftraggebern oder Marken liegen.
            </p>
          </div>

          <div className="space-y-4 border-t border-stone/30 pt-8">
            <h2 className="text-xl md:text-2xl font-heading font-medium">
              Anwendbares Recht
            </h2>
            <p className="font-body text-base text-ink/80 leading-relaxed">
              Es gilt schweizerisches Recht. Ausschliesslicher Gerichtsstand ist, soweit gesetzlich zulässig, Bern, Schweiz.
            </p>
          </div>

        </div>

        {/* Dynamic CTA */}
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
