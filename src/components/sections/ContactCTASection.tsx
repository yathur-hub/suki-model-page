import React from "react";
import { useNavigate } from "react-router-dom";
import Container from "../ui/Container";
import Button from "../ui/Button";

export const ContactCTASection: React.FC = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-bone py-20 md:py-28">
      <Container>
        <div className="max-w-2xl mx-auto text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-heading font-medium text-ink leading-[1.15]">
            Bereit für die nächste Produktion.
          </h2>
          
          <p className="text-base md:text-lg font-body font-normal text-ink/85 max-w-lg mx-auto">
            Anfragen werden direkt und zeitnah beantwortet.
          </p>

          <div className="pt-4">
            <Button
              variant="primary"
              onClick={() => navigate("/kontakt")}
              className="text-base md:text-lg px-8 py-4 rounded-md"
            >
              Verfügbarkeit anfragen
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default ContactCTASection;
