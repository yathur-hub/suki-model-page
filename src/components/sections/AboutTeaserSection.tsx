import React from "react";
import { useNavigate } from "react-router-dom";
import { getImageByKey } from "../../assets/images/imageManifest";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { ScrollRevealContainer, ScrollRevealItem } from "../ui/ScrollReveal";

export const AboutTeaserSection: React.FC = () => {
  const navigate = useNavigate();
  const teaserImage = getImageByKey("portrait-editorial-01");

  return (
    <section className="bg-bone py-16 md:py-24 overflow-hidden">
      <Container>
        <ScrollRevealContainer
          staggerDelay={0.12}
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
        >
          {/* Left Column: Image with scale effect */}
          <ScrollRevealItem variant="scale" duration={0.8} className="aspect-[3/4] overflow-hidden rounded-xl bg-stone max-w-md mx-auto w-full">
            <img
              src={teaserImage.src}
              alt={teaserImage.alt}
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </ScrollRevealItem>

          {/* Right Column: Text Content with fade-up */}
          <ScrollRevealItem variant="fade-up" duration={0.7} className="space-y-6 text-left">
            <div>
              <span className="block text-[13px] font-body font-medium uppercase tracking-[0.08em] text-caramel mb-2">
                Über mich
              </span>
              <h2 className="text-2xl md:text-3xl font-heading font-medium text-ink leading-[1.15]">
                Sukarsan Kathirgamanathan, Jahrgang 1996, aus Bern.
              </h2>
            </div>
            
            <p className="text-base md:text-[17px] font-body font-normal text-ink/80 leading-[1.6]">
              Offen, teamfähig und mit Freude an unterschiedlichen Stilrichtungen vor der Kamera &ndash; von ruhig-elegant bis urban-sportlich.
            </p>
            
            <div className="pt-2">
              <Button
                variant="text-link"
                onClick={() => navigate("/about")}
                className="text-base"
              >
                Mehr über mich &rarr;
              </Button>
            </div>
          </ScrollRevealItem>
        </ScrollRevealContainer>
      </Container>
    </section>
  );
};

export default AboutTeaserSection;
