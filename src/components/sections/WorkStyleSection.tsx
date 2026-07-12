import React from "react";
import Container from "../ui/Container";
import { ScrollReveal } from "../ui/ScrollReveal";

export const WorkStyleSection: React.FC = () => {
  return (
    <section className="bg-bone py-16 md:py-24 overflow-hidden">
      <Container>
        <ScrollReveal variant="fade-up" duration={0.7} className="max-w-2xl mx-auto text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-heading font-medium text-ink leading-[1.15]">
            Professionell am Set, offen für Feedback.
          </h2>
          <p className="text-base md:text-[17px] font-body font-normal text-ink/80 leading-[1.6]">
            Am Set steht eine professionelle, teamorientierte Zusammenarbeit im Vordergrund. Feedback wird konstruktiv aufgenommen, Absprachen werden zuverlässig eingehalten.
          </p>
        </ScrollReveal>
      </Container>
    </section>
  );
};

export default WorkStyleSection;
