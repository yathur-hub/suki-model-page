import React from "react";

export interface SectionHeadingProps {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  align?: "left" | "center" | "right";
  isPageTitle?: boolean; // If true, renders h1 style, else h2 style
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  headline,
  subheadline,
  align = "center",
  isPageTitle = false,
  className = "",
}) => {
  const alignmentClass = {
    left: "text-left",
    center: "text-center mx-auto",
    right: "text-right",
  }[align];

  return (
    <div className={`max-w-3xl ${alignmentClass} ${className}`}>
      {eyebrow && (
        <span className="block text-[13px] font-body font-medium uppercase tracking-[0.08em] text-caramel mb-2">
          {eyebrow}
        </span>
      )}
      
      {isPageTitle ? (
        <h1 className="text-3xl md:text-5xl font-heading font-light text-ink leading-[1.15] mb-4">
          {headline}
        </h1>
      ) : (
        <h2 className="text-2xl md:text-3xl font-heading font-medium text-ink leading-[1.15] mb-4">
          {headline}
        </h2>
      )}

      {subheadline && (
        <p className="text-base md:text-[17px] font-body font-normal text-ink/80 leading-[1.6]">
          {subheadline}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
