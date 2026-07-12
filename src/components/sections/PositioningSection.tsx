import React from "react";
import Container from "../ui/Container";
import { ScrollReveal } from "../ui/ScrollReveal";

export const PositioningSection: React.FC = () => {
  return (
    <section className="bg-bone py-16 md:py-24 overflow-hidden">
      <Container>
        <ScrollReveal variant="fade-up" duration={0.7} className="max-w-[800px] mx-auto text-center space-y-5">
          <h2 className="text-2xl md:text-3.5xl font-heading font-medium text-ink leading-[1.15]">
            Zwischen Studio, Strasse und Landschaft zuhause.
          </h2>
          <p className="text-base md:text-[18px] font-body font-normal text-ink/80 leading-[1.6]">
            Ob urbanes Studio-Setting, ruhiges Lifestyle-Interieur oder natürliche Aussenaufnahme &ndash; Sukarsan bewegt sich glaubwürdig zwischen unterschiedlichen visuellen Welten. Diese Vielseitigkeit macht ihn für ein breites Spektrum an Commercial-, Fashion- und Lifestyle-Projekten einsetzbar.
          </p>
        </ScrollReveal>
      </Container>
    </section>
  );
};

export default PositioningSection;
