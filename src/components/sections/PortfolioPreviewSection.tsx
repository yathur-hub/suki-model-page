import React from "react";
import { useNavigate } from "react-router-dom";
import { getImageByKey } from "../../assets/images/imageManifest";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { ScrollReveal, ScrollRevealContainer, ScrollRevealItem } from "../ui/ScrollReveal";

export const PortfolioPreviewSection: React.FC = () => {
  const navigate = useNavigate();

  const previewKeys = [
    "portrait-commercial-01",
    "fashion-studio-headwrap-01",
    "outdoor-pferd-01",
    "fashion-studio-headwrap-portrait-01",
    "lifestyle-interieur-hero-01",
    "fashion-studio-02",
  ];

  const images = previewKeys.map((key) => getImageByKey(key));

  return (
    <section className="bg-bone py-16 md:py-24 overflow-hidden">
      <Container className="space-y-12">
        <ScrollReveal variant="fade-up" duration={0.6}>
          <SectionHeading
            eyebrow="Portfolio"
            headline="Ein Ausschnitt aus dem Portfolio."
            align="center"
          />
        </ScrollReveal>

        {/* 6-Image Grid with stagger effect */}
        <ScrollRevealContainer
          staggerDelay={0.08}
          className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
        >
          {images.map((img) => (
            <ScrollRevealItem
              key={img.key}
              variant="scale"
              duration={0.7}
              className="relative aspect-[4/5] overflow-hidden rounded-xl bg-stone"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </ScrollRevealItem>
          ))}
        </ScrollRevealContainer>

        {/* Centered CTA */}
        <ScrollReveal variant="fade-up" delay={0.2} duration={0.6} className="text-center pt-4">
          <Button
            variant="secondary"
            onClick={() => navigate("/portfolio")}
          >
            Vollständiges Portfolio ansehen
          </Button>
        </ScrollReveal>
      </Container>
    </section>
  );
};

export default PortfolioPreviewSection;
