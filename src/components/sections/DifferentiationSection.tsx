import React from "react";
import Container from "../ui/Container";

export const DifferentiationSection: React.FC = () => {
  return (
    <section className="bg-stone py-16 md:py-24">
      <Container>
        <div className="max-w-[640px] mx-auto text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-heading font-medium text-ink leading-[1.15]">
            Direkter Kontakt, kurze Wege.
          </h2>
          <p className="text-base md:text-[17px] font-body font-normal text-ink/80 leading-[1.6]">
            Anfragen werden direkt und ohne Zwischenstationen beantwortet. Das bedeutet kurze Reaktionszeiten und eine unkomplizierte Abstimmung &ndash; von der ersten Anfrage bis zur Buchungsbestätigung.
          </p>
        </div>
      </Container>
    </section>
  );
};

export default DifferentiationSection;
