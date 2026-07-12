import React from "react";
import Seo from "../components/ui/Seo";
import HeroSection from "../components/sections/HeroSection";
import PositioningSection from "../components/sections/PositioningSection";
import PortfolioPreviewSection from "../components/sections/PortfolioPreviewSection";
import ServiceAreasSection from "../components/sections/ServiceAreasSection";
import ServicesSection from "../components/sections/ServicesSection";
import DifferentiationSection from "../components/sections/DifferentiationSection";
import WorkStyleSection from "../components/sections/WorkStyleSection";
import TrustElementsSection from "../components/sections/TrustElementsSection";
import AboutTeaserSection from "../components/sections/AboutTeaserSection";
import ModelDetailsTeaserSection from "../components/sections/ModelDetailsTeaserSection";
import ProjectFinderSection from "../components/sections/ProjectFinderSection";

export default function HomePage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Sukarsan Kathirgamanathan",
    "jobTitle": "Model",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Bern",
      "addressCountry": "CH"
    },
    "url": "https://www.sukarsan-kathirgamanathan.ch"
  };

  return (
    <div className="flex flex-col w-full bg-bone">
      <Seo
        title="Sukarsan Kathirgamanathan – Model aus Bern | Commercial, Fashion, Lifestyle"
        description="Model aus Bern für Commercial-, Fashion- und Lifestyle-Produktionen. Vielseitig vor der Kamera, direkt buchbar. Jetzt Verfügbarkeit anfragen."
        canonicalPath="/"
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* 3.1 Hero-Sektion */}
      <HeroSection />

      {/* 3.8 Vertrauenselemente (positioned high up to establish authority immediately) */}
      <TrustElementsSection />

      {/* 3.2 Positionierung */}
      <PositioningSection />

      {/* 3.3 Portfolio-Vorschau */}
      <PortfolioPreviewSection />

      {/* 3.4 Primäre Einsatzbereiche */}
      <ServiceAreasSection />

      {/* 3.5 Leistungen */}
      <ServicesSection />

      {/* 3.6 Differenzierung (bg-stone background section) */}
      <DifferentiationSection />

      {/* 3.7 Arbeitsweise */}
      <WorkStyleSection />

      {/* 3.9 About-Teaser */}
      <AboutTeaserSection />

      {/* 3.10 Modeldaten-Teaser (bg-stone background section) */}
      <ModelDetailsTeaserSection />

      {/* 3.11 Interaktiver Projekt-Finder (Abschlusssektion) */}
      <ProjectFinderSection />
    </div>
  );
}
