import React from "react";
import { useNavigate } from "react-router-dom";
import { getImageByKey } from "../../assets/images/imageManifest";
import Container from "../ui/Container";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";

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
    <section className="bg-bone py-16 md:py-24">
      <Container className="space-y-12">
        <SectionHeading
          eyebrow="Portfolio"
          headline="Ein Ausschnitt aus dem Portfolio."
          align="center"
        />

        {/* 6-Image Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {images.map((img) => (
            <div key={img.key} className="relative aspect-[4/5] overflow-hidden rounded-xl bg-stone">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          ))}
        </div>

        {/* Centered CTA */}
        <div className="text-center pt-4">
          <Button
            variant="secondary"
            onClick={() => navigate("/portfolio")}
          >
            Vollständiges Portfolio ansehen
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default PortfolioPreviewSection;
