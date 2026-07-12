import React from "react";
import { useNavigate } from "react-router-dom";
import Container from "../ui/Container";
import Button from "../ui/Button";
import { ScrollReveal } from "../ui/ScrollReveal";

export const ModelDetailsTeaserSection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-stone py-16 md:py-24 overflow-hidden">
      <Container>
        <ScrollReveal variant="fade-up" duration={0.7} className="max-w-2xl mx-auto text-center space-y-6">
          <div>
            <span className="block text-[13px] font-body font-medium uppercase tracking-[0.08em] text-caramel mb-2">
              Modeldaten
            </span>
            <h2 className="text-2xl md:text-3xl font-heading font-medium text-ink leading-[1.15]">
              Grösse, Masse, Konfektion auf einen Blick.
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
            <Button
              variant="secondary"
              onClick={() => navigate("/modeldaten")}
            >
              Modeldaten ansehen
            </Button>
            
            <a
              href="https://github.com/yathur-hub/sukarsan-Model-bilder/raw/main/Sukarsan_Kathirgamanathan_Sedcard_Digital.pdf"
              target="_blank"
              rel="noopener noreferrer"
              download="Sukarsan_Kathirgamanathan_Sedcard_Digital.pdf"
              className="inline-block"
            >
              <Button
                variant="primary"
                className="w-full sm:w-auto"
              >
                Sedcard herunterladen
              </Button>
            </a>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
};

export default ModelDetailsTeaserSection;
