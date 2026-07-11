import React from "react";
import { useNavigate } from "react-router-dom";
import Seo from "../components/ui/Seo";
import { getImageByKey } from "../assets/images/imageManifest";
import { getHighlightsText } from "../data/modelHighlights";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Card from "../components/ui/Card";

export default function AboutPage() {
  const navigate = useNavigate();
  const profileImage = getImageByKey("lifestyle-interieur-hero-01");
  const highlightsText = getHighlightsText();

  return (
    <div className="bg-bone w-full min-h-screen">
      <Seo
        title="Über mich – Sukarsan Kathirgamanathan"
        description="Model aus Bern, Jahrgang 1996. Offen, teamfähig und vielseitig vor der Kamera. Mehr über Sukarsan Kathirgamanathan."
        canonicalPath="/about"
      />
      {/* 3.1 Seiteneinstieg / Hero der Seite */}
      <section className="py-12 md:py-20 bg-bone">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Column: Image */}
            <div className="aspect-[3/4] w-full max-w-md mx-auto overflow-hidden rounded-xl bg-stone shadow-sm">
              <img
                src={profileImage.src}
                alt={profileImage.alt}
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Right Column: Hero Intro text */}
            <div className="space-y-6 text-left">
              <div>
                <span className="block text-[13px] font-body font-medium uppercase tracking-[0.08em] text-caramel mb-2">
                  Über mich
                </span>
                <h1 className="text-3xl md:text-4xl font-heading font-light text-ink leading-[1.15] mb-4">
                  Sukarsan Kathirgamanathan
                </h1>
              </div>
              
              <p className="text-lg font-body font-normal text-ink/90 leading-[1.6]">
                Sukarsan Kathirgamanathan, Jahrgang 1996, lebt in Bern. Offen, teamfähig und mit Freude an unterschiedlichen Stilrichtungen vor der Kamera &ndash; von ruhig-elegant bis urban-sportlich.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 3.2 Lange Version */}
      <section className="py-12 md:py-16 bg-bone border-t border-stone/30">
        <Container>
          <div className="max-w-2xl mx-auto text-left space-y-6">
            <p className="text-base font-body text-ink/80 leading-[1.6]">
              Ich heisse Sukarsan Kathirgamanathan, bin Jahrgang 1996 und lebe in Bern. Vor der Kamera zu stehen, macht mir seit meiner ersten Erfahrung im Modeling grosse Freude &ndash; besonders das Ausprobieren unterschiedlicher Stile und das Zeigen verschiedener Facetten meiner Persönlichkeit, von elegant bis sportlich, von klassisch bis modern.
            </p>
            <p className="text-base font-body text-ink/80 leading-[1.6]">
              Ich bin ein offener, freundlicher Mensch, arbeite gerne im Team und nehme Feedback positiv auf. Mir ist es wichtig, bei jedem Shooting professionell aufzutreten und gleichzeitig eine entspannte Atmosphäre zu schaffen. Mein Ziel ist es, mich als Model weiterzuentwickeln, neue Erfahrungen zu sammeln und mit kreativen Menschen an spannenden Projekten zu arbeiten.
            </p>
          </div>
        </Container>
      </section>

      {/* 3.3 Arbeitsverständnis */}
      <section className="py-12 md:py-16 bg-bone border-t border-stone/30">
        <Container>
          <div className="max-w-2xl mx-auto text-left space-y-4">
            <h2 className="text-2xl md:text-3xl font-heading font-medium text-ink leading-[1.15]">
              Arbeitsverständnis
            </h2>
            <p className="text-base font-body text-ink/80 leading-[1.6]">
              Zuverlässigkeit und Pünktlichkeit sind für mich selbstverständlich. Ich bereite mich auf jedes Shooting vor und bin offen für Regieanweisungen und Feedback am Set. Klare Kommunikation vor der Produktion &ndash; zu Ablauf, Erwartungen und Rahmenbedingungen &ndash; ist mir wichtig.
            </p>
          </div>
        </Container>
      </section>

      {/* 3.4 Modeldaten-Teaser */}
      <section className="py-12 md:py-16 bg-bone">
        <Container>
          <div className="max-w-2xl mx-auto">
            <Card className="bg-stone border border-stone/50 rounded-xl p-8 text-center space-y-4 shadow-none">
              <p className="text-base md:text-lg font-body font-medium text-ink/90 leading-relaxed">
                {highlightsText}
              </p>
              
              <div className="pt-2">
                <Button
                  variant="text-link"
                  onClick={() => navigate("/modeldaten")}
                  className="text-sm md:text-base font-medium"
                >
                  Alle Modeldaten ansehen &rarr;
                </Button>
              </div>
            </Card>
          </div>
        </Container>
      </section>

      {/* 3.5 Abschluss-CTA */}
      <section className="py-16 md:py-24 bg-bone border-t border-stone/30">
        <Container>
          <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
            <Button
              variant="primary"
              onClick={() => navigate("/kontakt")}
              className="w-full sm:w-auto"
            >
              Verfügbarkeit anfragen
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate("/modeldaten")}
              className="w-full sm:w-auto"
            >
              Modeldaten ansehen
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}

