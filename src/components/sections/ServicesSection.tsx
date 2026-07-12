import React from "react";
import { useNavigate } from "react-router-dom";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { ScrollReveal } from "../ui/ScrollReveal";

export const ServicesSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-bone py-16 md:py-24 overflow-hidden">
      <Container>
        <ScrollReveal variant="fade-up" duration={0.7} className="max-w-2xl mx-auto text-center space-y-8">
          <h2 className="text-2xl md:text-3xl font-heading font-medium text-ink leading-[1.15]">
            Foto-Modeling für Ihre nächste Produktion.
          </h2>
          
          <p className="text-base md:text-[17px] font-body font-normal text-ink/80 leading-[1.6]">
            Buchbar für Fotoproduktionen im Studio oder vor Ort, für klassisches Commercial-Modeling ebenso wie für Fashion- und E-Commerce-Aufnahmen. Projektumfang, Nutzungsrechte und Verfügbarkeit werden individuell besprochen.
          </p>
          
          <div className="pt-2">
            <Button
              variant="primary"
              onClick={() => navigate("/modeling")}
            >
              Projekt besprechen
            </Button>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
};

export default ServicesSection;
