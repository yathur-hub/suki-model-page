import React from "react";
import { useNavigate } from "react-router-dom";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Card from "../ui/Card";
import Button from "../ui/Button";

export const ServiceAreasSection: React.FC = () => {
  const navigate = useNavigate();

  const areas = [
    { title: "Commercial & Lifestyle" },
    { title: "Fashion & Editorial" },
    { title: "E-Commerce & Katalog" },
    { title: "Outdoor & Lifestyle" },
  ];

  return (
    <section className="bg-bone py-16 md:py-24">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Einsatzbereiche"
          headline="Verfügbar für diese Projektarten."
          align="center"
        />

        {/* 4-Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {areas.map((area, index) => (
            <Card key={index} className="flex flex-col justify-between items-start min-h-[160px] hover:translate-y-[-2px] transition-transform duration-300">
              <span className="text-[13px] font-body font-medium uppercase tracking-[0.08em] text-caramel">
                0{index + 1}
              </span>
              <h3 className="text-[1.125rem] font-heading font-medium text-ink mt-4">
                {area.title}
              </h3>
            </Card>
          ))}
        </div>

        {/* Centered CTA */}
        <div className="text-center pt-4">
          <Button
            variant="secondary"
            onClick={() => navigate("/modeling")}
          >
            Mehr zu den Leistungen
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default ServiceAreasSection;
