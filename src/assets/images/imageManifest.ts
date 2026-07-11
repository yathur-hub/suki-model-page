// src/assets/images/imageManifest.ts

// Hinweis: Bilder werden aktuell direkt von GitHub Raw geladen (unkomprimierte Originale). Für Produktion wird empfohlen, komprimierte WebP-Varianten separat zu erzeugen und lokal auszuliefern, ohne die Originaldateien im Quell-Repository zu verändern.

export type ImageCategory = "outdoor" | "portrait" | "interieur" | "fashion";
export type ImageOrientation = "portrait" | "landscape";

export interface PortfolioImage {
  key: string;
  githubFile: string;
  src: string;
  category: ImageCategory;
  alt: string;
  orientation: ImageOrientation;
  featured?: boolean;
}

const RAW_BASE = "https://raw.githubusercontent.com/yathur-hub/sukarsan-Model-bilder/main/";

const raw = (file: string) => `${RAW_BASE}${file}`;

export const portfolioImages: PortfolioImage[] = [
  // Outdoor & Lifestyle
  { key: "outdoor-hero-weitwinkel-01", githubFile: "page013_img01_xref273.jpeg", src: raw("page013_img01_xref273.jpeg"), category: "outdoor", alt: "Sukarsan Kathirgamanathan, Outdoor-Lifestyle-Aufnahme mit Pferd in weiter Landschaft, Bern", orientation: "portrait", featured: true },
  { key: "outdoor-pferd-01", githubFile: "page001_img01_xref198.jpeg", src: raw("page001_img01_xref198.jpeg"), category: "outdoor", alt: "Sukarsan Kathirgamanathan, Outdoor-Lifestyle-Aufnahme mit Pferd, Nahaufnahme, Bern", orientation: "portrait" },
  { key: "outdoor-pferd-02", githubFile: "page004_img05_xref227.jpeg", src: raw("page004_img05_xref227.jpeg"), category: "outdoor", alt: "Sukarsan Kathirgamanathan, Outdoor-Lifestyle-Aufnahme mit Pferd, Bern", orientation: "portrait" },
  { key: "outdoor-pferd-urban-01", githubFile: "page011_img01_xref265.jpeg", src: raw("page011_img01_xref265.jpeg"), category: "outdoor", alt: "Sukarsan Kathirgamanathan, Outdoor-Lifestyle-Aufnahme mit Pferd vor urbanem Hintergrund, Bern", orientation: "portrait" },
  { key: "outdoor-pferd-03", githubFile: "page012_img01_xref269.jpeg", src: raw("page012_img01_xref269.jpeg"), category: "outdoor", alt: "Sukarsan Kathirgamanathan, Outdoor-Lifestyle-Aufnahme mit Pferd, Nahaufnahme, Bern", orientation: "portrait" },

  // Commercial & Editorial Portrait
  { key: "portrait-commercial-01", githubFile: "page004_img06_xref228.jpeg", src: raw("page004_img06_xref228.jpeg"), category: "portrait", alt: "Sukarsan Kathirgamanathan, Commercial-Portrait im Studio, Bern", orientation: "portrait", featured: true },
  { key: "portrait-editorial-01", githubFile: "page008_img01_xref249.jpeg", src: raw("page008_img01_xref249.jpeg"), category: "portrait", alt: "Sukarsan Kathirgamanathan, Editorial-Portrait, Bern", orientation: "portrait", featured: true },

  // Lifestyle Interieur
  { key: "lifestyle-interieur-01", githubFile: "page006_img01_xref237.jpeg", src: raw("page006_img01_xref237.jpeg"), category: "interieur", alt: "Sukarsan Kathirgamanathan, Lifestyle-Aufnahme im Interieur, Bern", orientation: "landscape" },
  { key: "lifestyle-interieur-02", githubFile: "page006_img02_xref238.jpeg", src: raw("page006_img02_xref238.jpeg"), category: "interieur", alt: "Sukarsan Kathirgamanathan, Lifestyle-Aufnahme im Interieur, Bern", orientation: "landscape" },
  { key: "lifestyle-interieur-03", githubFile: "page009_img02_xref254.jpeg", src: raw("page009_img02_xref254.jpeg"), category: "interieur", alt: "Sukarsan Kathirgamanathan, Lifestyle-Aufnahme im Interieur, Bern", orientation: "landscape" },

  // Fashion & Editorial (Studio)
  { key: "fashion-studio-01", githubFile: "page004_img01_xref223.jpeg", src: raw("page004_img01_xref223.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Bern", orientation: "portrait" },
  { key: "fashion-mood-bewegung-01", githubFile: "page004_img02_xref224.jpeg", src: raw("page004_img02_xref224.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Lifestyle-Stimmungsaufnahme im Freien, Bern", orientation: "landscape" },
  { key: "fashion-detail-scarf-01", githubFile: "page004_img03_xref225.jpeg", src: raw("page004_img03_xref225.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Detailaufnahme, Bern", orientation: "landscape" },
  { key: "fashion-studio-02", githubFile: "page004_img04_xref226.jpeg", src: raw("page004_img04_xref226.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Ganzkörper, Bern", orientation: "portrait", featured: true },
  { key: "fashion-studio-03", githubFile: "page005_img01_xref233.jpeg", src: raw("page005_img01_xref233.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Bern", orientation: "portrait" },
  { key: "fashion-studio-04", githubFile: "page014_img01_xref277.jpeg", src: raw("page014_img01_xref277.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Bern", orientation: "portrait" },
  { key: "fashion-studio-ruecken-01", githubFile: "page015_img01_xref282.jpeg", src: raw("page015_img01_xref282.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Rückenansicht, Bern", orientation: "portrait" },
  { key: "fashion-studio-profil-01", githubFile: "page015_img02_xref284.jpeg", src: raw("page015_img02_xref284.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Seitprofil, Bern", orientation: "portrait" },
  { key: "fashion-studio-dynamic-01", githubFile: "page016_img01_xref290.jpeg", src: raw("page016_img01_xref290.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, dynamische Pose, Bern", orientation: "portrait" },
  { key: "fashion-studio-dynamic-02", githubFile: "page016_img02_xref397.jpeg", src: raw("page016_img02_xref397.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Bern", orientation: "landscape" },
  { key: "fashion-studio-hero-alt-01", githubFile: "page017_img01_xref294.jpeg", src: raw("page017_img01_xref294.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio mit Kopfbedeckung, Bern", orientation: "portrait", featured: true },
  { key: "fashion-studio-05", githubFile: "page018_img01_xref298.jpeg", src: raw("page018_img01_xref298.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Bern", orientation: "portrait" },
  { key: "fashion-studio-halbprofil-01", githubFile: "page018_img02_xref299.jpeg", src: raw("page018_img02_xref299.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Halbprofil, Bern", orientation: "landscape" },
  { key: "fashion-studio-06", githubFile: "page018_img03_xref300.jpeg", src: raw("page018_img03_xref300.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Bern", orientation: "portrait" },
  { key: "fashion-studio-07", githubFile: "page019_img01_xref304.jpeg", src: raw("page019_img01_xref304.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Bern", orientation: "portrait" },
  { key: "fashion-portrait-nah-01", githubFile: "page019_img02_xref305.jpeg", src: raw("page019_img02_xref305.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Nahaufnahme Portrait, Bern", orientation: "landscape", featured: true },
  { key: "fashion-studio-08", githubFile: "page019_img03_xref306.jpeg", src: raw("page019_img03_xref306.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Bern", orientation: "portrait" },
  { key: "fashion-studio-dynamic-03", githubFile: "page020_img01_xref310.jpeg", src: raw("page020_img01_xref310.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, dynamische Pose, Bern", orientation: "portrait" },
  { key: "fashion-studio-09", githubFile: "page021_img01_xref315.jpeg", src: raw("page021_img01_xref315.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Bern", orientation: "portrait" },
  { key: "fashion-studio-10", githubFile: "page021_img03_xref317.jpeg", src: raw("page021_img03_xref317.jpeg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Bern", orientation: "portrait" },

  // --- Batch 2: Studioshoot "OTHI" (33 neue, freigegebene Bilder) ---

  // Fashion & Editorial (28)
  { key: "fashion-studio-11", githubFile: "STUDIOSHOOT OTHI_-222 3.jpg", src: raw("STUDIOSHOOT%20OTHI_-222%203.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, dunkler Sweater, Bern", orientation: "portrait" },
  { key: "fashion-studio-12", githubFile: "STUDIOSHOOT OTHI_-364 3.jpg", src: raw("STUDIOSHOOT%20OTHI_-364%203.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, brauner Sweater, Bern", orientation: "portrait" },
  { key: "fashion-studio-back-01", githubFile: "STUDIOSHOOT OTHI_-366 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-366%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Rückenansicht, Bern", orientation: "landscape" },
  { key: "fashion-studio-back-02", githubFile: "STUDIOSHOOT OTHI_-367 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-367%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Rückenansicht Nahaufnahme, Bern", orientation: "landscape" },
  { key: "fashion-studio-walk-01", githubFile: "STUDIOSHOOT OTHI_-368 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-368%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Seitprofil gehend, Bern", orientation: "portrait" },
  { key: "fashion-studio-profil-02", githubFile: "STUDIOSHOOT OTHI_-371 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-371%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Seitprofil, Bern", orientation: "landscape" },
  { key: "fashion-studio-back-03", githubFile: "STUDIOSHOOT OTHI_-372 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-372%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Rückenansicht Nahaufnahme, Bern", orientation: "landscape" },
  { key: "fashion-studio-profil-03", githubFile: "STUDIOSHOOT OTHI_-376 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-376%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Seitprofil, Bern", orientation: "landscape" },
  { key: "fashion-studio-headwrap-01", githubFile: "STUDIOSHOOT OTHI_-416 3.jpg", src: raw("STUDIOSHOOT%20OTHI_-416%203.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio mit Kopfbedeckung, Bern", orientation: "portrait", featured: true },
  { key: "fashion-studio-headwrap-02", githubFile: "STUDIOSHOOT OTHI_-419 3.jpg", src: raw("STUDIOSHOOT%20OTHI_-419%203.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio mit Kopfbedeckung, Bern", orientation: "portrait" },
  { key: "fashion-studio-headwrap-03", githubFile: "STUDIOSHOOT OTHI_-424 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-424%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio mit Kopfbedeckung, Bern", orientation: "portrait" },
  { key: "fashion-studio-headwrap-04", githubFile: "STUDIOSHOOT OTHI_-426 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-426%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio mit Kopfbedeckung, Bern", orientation: "portrait" },
  { key: "fashion-studio-headwrap-portrait-01", githubFile: "STUDIOSHOOT OTHI_-431 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-431%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Nahaufnahme mit Kopfbedeckung, Bern", orientation: "landscape", featured: true },
  { key: "fashion-studio-headwrap-portrait-02", githubFile: "STUDIOSHOOT OTHI_-433 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-433%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Nahaufnahme mit Kopfbedeckung, Bern", orientation: "landscape" },
  { key: "fashion-studio-headwrap-05", githubFile: "STUDIOSHOOT OTHI_-434 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-434%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio mit Kopfbedeckung, Bern", orientation: "landscape" },
  { key: "fashion-studio-13", githubFile: "STUDIOSHOOT OTHI_-437 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-437%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, weisses Shirt, Denim-Shorts, Bern", orientation: "portrait" },
  { key: "fashion-studio-back-04", githubFile: "STUDIOSHOOT OTHI_-440 3.jpg", src: raw("STUDIOSHOOT%20OTHI_-440%203.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Rückenansicht, Bern", orientation: "landscape" },
  { key: "fashion-studio-profil-04", githubFile: "STUDIOSHOOT OTHI_-444 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-444%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Seitprofil, Bern", orientation: "portrait" },
  { key: "fashion-studio-headwrap-portrait-03", githubFile: "STUDIOSHOOT OTHI_-447 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-447%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Nahaufnahme mit Kopfbedeckung, Bern", orientation: "landscape" },
  { key: "fashion-studio-tank-01", githubFile: "STUDIOSHOOT OTHI_-462 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-462%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Tanktop, Bern", orientation: "portrait" },
  { key: "fashion-studio-tank-02", githubFile: "STUDIOSHOOT OTHI_-464 3.jpg", src: raw("STUDIOSHOOT%20OTHI_-464%203.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Tanktop, Bern", orientation: "landscape" },
  { key: "fashion-studio-leo-01", githubFile: "STUDIOSHOOT OTHI_-492 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-492%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Ganzkörper, Bern", orientation: "portrait" },
  { key: "fashion-studio-leo-back-01", githubFile: "STUDIOSHOOT OTHI_-494 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-494%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Rückenansicht, Bern", orientation: "portrait" },
  { key: "fashion-studio-leo-back-02", githubFile: "STUDIOSHOOT OTHI_-499 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-499%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, Rückenansicht, Bern", orientation: "portrait" },
  { key: "fashion-studio-leo-walk-01", githubFile: "STUDIOSHOOT OTHI_-500 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-500%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, gehend, Bern", orientation: "portrait" },
  { key: "fashion-studio-dynamic-04", githubFile: "STUDIOSHOOT OTHI_-524 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-524%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, dynamische Pose, Bern", orientation: "portrait" },
  { key: "fashion-studio-dynamic-05", githubFile: "STUDIOSHOOT OTHI_-526 3.jpg", src: raw("STUDIOSHOOT%20OTHI_-526%203.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, dynamische Pose, Bern", orientation: "portrait" },
  { key: "fashion-studio-dynamic-06", githubFile: "STUDIOSHOOT OTHI_-528 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-528%202.jpg"), category: "fashion", alt: "Sukarsan Kathirgamanathan, Fashion-Aufnahme im Studio, dynamische Pose, Bern", orientation: "portrait" },

  // Lifestyle Interieur (5)
  { key: "lifestyle-interieur-04", githubFile: "STUDIOSHOOT OTHI_-636 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-636%202.jpg"), category: "interieur", alt: "Sukarsan Kathirgamanathan, Lifestyle-Aufnahme im Interieur, Sessel, Bern", orientation: "portrait" },
  { key: "lifestyle-interieur-hero-01", githubFile: "STUDIOSHOOT OTHI_-685 4.jpg", src: raw("STUDIOSHOOT%20OTHI_-685%204.jpg"), category: "interieur", alt: "Sukarsan Kathirgamanathan, Lifestyle-Aufnahme im Interieur, Sessel, Bern", orientation: "landscape", featured: true },
  { key: "lifestyle-interieur-05", githubFile: "STUDIOSHOOT OTHI_-688 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-688%202.jpg"), category: "interieur", alt: "Sukarsan Kathirgamanathan, Lifestyle-Aufnahme im Interieur, nachdenklich, Bern", orientation: "landscape" },
  { key: "lifestyle-interieur-06", githubFile: "STUDIOSHOOT OTHI_-696 3.jpg", src: raw("STUDIOSHOOT%20OTHI_-696%203.jpg"), category: "interieur", alt: "Sukarsan Kathirgamanathan, Lifestyle-Aufnahme im Interieur, Sessel, Bern", orientation: "landscape" },
  { key: "lifestyle-interieur-07", githubFile: "STUDIOSHOOT OTHI_-700 2.jpg", src: raw("STUDIOSHOOT%20OTHI_-700%202.jpg"), category: "interieur", alt: "Sukarsan Kathirgamanathan, Lifestyle-Aufnahme im Interieur, Sessel, Bern", orientation: "landscape" },
];

export const getImageByKey = (key: string): PortfolioImage => {
  const image = portfolioImages.find((img) => img.key === key);
  if (!image) {
    throw new Error(`Image with key "${key}" not found in imageManifest.`);
  }
  return image;
};

export const getImagesByCategory = (category: ImageCategory): PortfolioImage[] =>
  portfolioImages.filter((img) => img.category === category);
