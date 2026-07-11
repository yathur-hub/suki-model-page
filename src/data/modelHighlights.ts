// src/data/modelHighlights.ts

export interface ModelHighlight {
  label: string;
  value: string;
}

export const modelHighlights: ModelHighlight[] = [
  { label: "Grösse", value: "180 cm" },
  { label: "Konfektionsgrösse", value: "L" },
  { label: "Schuhgrösse", value: "43" },
  { label: "Augenfarbe", value: "Dunkelbraun" },
];

export const getHighlightsText = (): string => {
  return modelHighlights.map((hl) => `${hl.label} ${hl.value}`).join(" · ");
};
