import React from "react";
import { useNavigate } from "react-router-dom";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Button from "../ui/Button";
import { ScrollReveal, ScrollRevealContainer, ScrollRevealItem } from "../ui/ScrollReveal";

export const ServiceAreasSection: React.FC = () => {
  const navigate = useNavigate();

  const areas = [
    { title: "Commercial & Lifestyle" },
    { title: "Fashion & Editorial" },
    { title: "E-Commerce & Katalog" },
    { title: "Outdoor & Lifestyle" },
  ];

  return (
    <section className="bg-bone py-16 md:py-24 overflow-hidden">
      <Container className="space-y-12">
        <ScrollReveal variant="fade-up" duration={0.6}>
          <SectionHeading
            eyebrow="Einsatzbereiche"
            headline="Verfügbar für diese Projektarten."
            align="center"
          />
        </ScrollReveal>

        {/* 4-Card Grid with stagger reveal */}
        <ScrollRevealContainer
          staggerDelay={0.08}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {areas.map((area, index) => (
            <ScrollRevealItem key={index} variant="fade-up" duration={0.6}>
              <Card className="flex flex-col justify-between items-start min-h-[160px] hover:translate-y-[-2px] transition-transform duration-300 w-full">
                <span className="text-[13px] font-body font-medium uppercase tracking-[0.08em] text-caramel">
                  0{index + 1}
                </span>
                <h3 className="text-[1.125rem] font-heading font-medium text-ink mt-4">
                  {area.title}
                </h3>
              </Card>
            </ScrollRevealItem>
          ))}
        </ScrollRevealContainer>

        {/* Centered CTA */}
        <ScrollReveal variant="fade-up" delay={0.2} duration={0.6} className="text-center pt-4">
          <Button
            variant="secondary"
            onClick={() => navigate("/modeling")}
          >
            Mehr zu den Leistungen
          </Button>
        </ScrollReveal>
      </Container>
    </section>
  );
};

export default ServiceAreasSection;
