import React from "react";
import { useNavigate } from "react-router-dom";
import { getImageByKey } from "../../assets/images/imageManifest";
import Button from "../ui/Button";
import { ScrollReveal, ScrollRevealContainer, ScrollRevealItem } from "../ui/ScrollReveal";

export const HeroSection: React.FC = () => {
  const navigate = useNavigate();
  const heroImage = getImageByKey("outdoor-hero-weitwinkel-01");

  return (
    <section className="relative min-h-[70vh] md:min-h-[85vh] w-full flex items-end overflow-hidden">
      {/* Background Image - with a subtle scale-up transition */}
      <img
        src={heroImage.src}
        alt={heroImage.alt}
        loading="eager"
        fetchPriority="high"
        className="absolute inset-0 w-full h-full object-cover object-center"
      />
      
      {/* Dark Overlay for readability - premium editorial gradient to ensure high contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/65 to-ink/25" />

      {/* Hero Content Container with custom delay staggering */}
      <ContainerReveal className="relative w-full max-w-[1200px] mx-auto px-5 md:px-10 pb-16 md:pb-24 pt-32 text-bone z-10">
        <div className="max-w-3xl">
          <ScrollRevealContainer staggerDelay={0.12} delay={0.1} threshold={0}>
            <ScrollRevealItem variant="fade-up" duration={0.7}>
              <span className="block text-[13px] font-body font-medium uppercase tracking-[0.08em] !text-bone/90 mb-3">
                Model &middot; Bern, Schweiz
              </span>
            </ScrollRevealItem>
            
            <ScrollRevealItem variant="fade-up" duration={0.7}>
              <h1 className="text-3xl md:text-5xl font-heading font-light leading-[1.15] !text-bone mb-4">
                Model aus Bern für Commercial-, Fashion- und Lifestyle-Produktionen.
              </h1>
            </ScrollRevealItem>
            
            <ScrollRevealItem variant="fade-up" duration={0.7}>
              <p className="text-base md:text-[17px] font-body font-normal !text-bone/95 leading-[1.6] mb-8 max-w-2xl">
                Vielseitig vor der Kamera, zuverlässig am Set &ndash; offen für Anfragen aus der ganzen Schweiz.
              </p>
            </ScrollRevealItem>
            
            <ScrollRevealItem variant="fade-up" duration={0.7}>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  variant="primary"
                  onClick={() => navigate("/kontakt")}
                  className="px-6 py-3 border border-transparent"
                >
                  Verfügbarkeit anfragen
                </Button>
                
                {/* Custom secondary style with Bone border and text for high-contrast on dark overlay */}
                <Button
                  variant="secondary"
                  onClick={() => navigate("/portfolio")}
                  className="px-6 py-3 !text-bone !border-bone hover:bg-bone/10 bg-transparent"
                >
                  Portfolio ansehen
                </Button>
              </div>
            </ScrollRevealItem>
          </ScrollRevealContainer>
        </div>
      </ContainerReveal>
    </section>
  );
};

// Simple container wrapper component so we don't duplicate tailwind styling of the container
const ContainerReveal: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => {
  return <div className={className}>{children}</div>;
};

export default HeroSection;
