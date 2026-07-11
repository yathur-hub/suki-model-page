import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Seo from "../components/ui/Seo";
import { portfolioImages, PortfolioImage } from "../assets/images/imageManifest";
import Container from "../components/ui/Container";
import SectionHeading from "../components/ui/SectionHeading";
import Button from "../components/ui/Button";
import Badge from "../components/ui/Badge";
import Lightbox from "../components/ui/Lightbox";

// Category mappings as requested
export const categoryFilterMap: Record<string, "commercial" | "fashion" | "outdoor"> = {
  outdoor: "outdoor",
  portrait: "commercial",
  interieur: "commercial",
  fashion: "fashion",
};

export const filterOptions = [
  { key: "all", label: "Alle" },
  { key: "commercial", label: "Commercial & Lifestyle" },
  { key: "fashion", label: "Fashion & Editorial" },
  { key: "outdoor", label: "Outdoor & Lifestyle" },
] as const;

export type FilterKey = (typeof filterOptions)[number]["key"];

export default function PortfolioPage() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  
  // Lightbox state
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Filter images based on mapped categories
  const filteredImages = portfolioImages.filter((image) => {
    if (activeFilter === "all") return true;
    const mappedCategory = categoryFilterMap[image.category];
    return mappedCategory === activeFilter;
  });

  // Category specific description text
  const categoryDescription = {
    all: "",
    commercial: "Ruhige, natürliche Aufnahmen für Commercial- und Lifestyle-Produktionen.",
    fashion: "Studio-Aufnahmen mit klarer Bildsprache und wechselnden Looks.",
    outdoor: "Natürliche Aufnahmen im Aussenraum, mit ruhiger, erdverbundener Ausstrahlung.",
  }[activeFilter];

  // Helper to resolve user-friendly label for badges
  const getPublicCategoryLabel = (internalCategory: string) => {
    const mapped = categoryFilterMap[internalCategory];
    const found = filterOptions.find((opt) => opt.key === mapped);
    return found ? found.label : "Commercial";
  };

  // Lightbox handlers
  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const handleCloseLightbox = () => {
    setLightboxIndex(null);
  };

  const handlePrevLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : filteredImages.length - 1));
  };

  const handleNextLightbox = () => {
    if (lightboxIndex === null) return;
    setLightboxIndex((prev) => (prev !== null && prev < filteredImages.length - 1 ? prev + 1 : 0));
  };

  return (
    <div className="bg-bone py-12 md:py-20">
      <Seo
        title="Portfolio – Sukarsan Kathirgamanathan, Model Bern"
        description="Aktuelle Aufnahmen aus Commercial, Fashion und Outdoor-Lifestyle. Portfolio von Sukarsan Kathirgamanathan, Model aus Bern."
        canonicalPath="/portfolio"
      />
      <Container className="space-y-12">
        {/* 3.1 Seiteneinstieg */}
        <div className="text-center space-y-4">
          <SectionHeading
            eyebrow="Galerie"
            headline="Portfolio"
            subheadline="Eine Auswahl aktueller Aufnahmen – von Studio-Fashion bis Outdoor-Lifestyle. Für individuelle Anfragen oder weiteres Bildmaterial gerne direkt Kontakt aufnehmen."
            isPageTitle={true}
            align="center"
          />
        </div>

        {/* 3.3 Filterleiste */}
        <div className="space-y-6">
          <div className="flex justify-start md:justify-center overflow-x-auto pb-2 scrollbar-none -mx-5 px-5 md:mx-0 md:px-0">
            <div className="flex gap-2.5 whitespace-nowrap">
              {filterOptions.map((opt) => {
                const isActive = activeFilter === opt.key;
                return (
                  <button
                    key={opt.key}
                    onClick={() => {
                      setActiveFilter(opt.key);
                      setLightboxIndex(null); // Clear lightbox context if open
                    }}
                    className={`px-5 py-3 text-sm font-body font-medium rounded-full transition-all duration-200 focus-visible:ring-2 focus-visible:ring-umber focus-visible:ring-offset-2 ${
                      isActive
                        ? "bg-umber text-bone"
                        : "bg-transparent border border-taupe text-ink hover:bg-taupe/15"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Conditional Category description text */}
          {activeFilter !== "all" && categoryDescription && (
            <p className="text-center font-body text-sm text-ink/80 animate-fade-in">
              {categoryDescription}
            </p>
          )}
        </div>

        {/* 3.4 Bildergalerie */}
        {filteredImages.length === 0 ? (
          /* 3.6 Empty State Fallback */
          <div className="py-16 text-center space-y-4">
            <p className="font-body text-ink/70">
              Für diesen Bereich folgen in Kürze neue Aufnahmen. Für individuelle Anfragen gerne direkt Kontakt aufnehmen.
            </p>
            <Button variant="secondary" onClick={() => navigate("/kontakt")}>
              Kontakt aufnehmen
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {filteredImages.map((img, index) => (
              <button
                key={img.key}
                onClick={() => handleOpenLightbox(index)}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl bg-stone text-left w-full focus-visible:ring-2 focus-visible:ring-umber focus-visible:ring-offset-2 focus-visible:outline-none"
                aria-label={`Bild vergrössern: ${img.alt}`}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                
                {/* Subtle Hover Overlay for public category badge */}
                <div className="absolute inset-0 bg-ink/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <Badge className="bg-bone/90 text-ink text-xs py-0.5 px-2.5 backdrop-blur-sm pointer-events-none">
                    {getPublicCategoryLabel(img.category)}
                  </Badge>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* 3.7 CTA nach der Galerie */}
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-10 border-t border-stone/50">
          <Button variant="primary" onClick={() => navigate("/kontakt")}>
            Verfügbarkeit anfragen
          </Button>
          <Button variant="secondary" onClick={() => navigate("/modeldaten")}>
            Sedcard ansehen
          </Button>
        </div>
      </Container>

      {/* 3.5 Lightbox Modal Overlay */}
      {lightboxIndex !== null && filteredImages[lightboxIndex] && (
        <Lightbox
          image={filteredImages[lightboxIndex]}
          imagesList={filteredImages}
          onClose={handleCloseLightbox}
          onPrev={handlePrevLightbox}
          onNext={handleNextLightbox}
        />
      )}
    </div>
  );
}
