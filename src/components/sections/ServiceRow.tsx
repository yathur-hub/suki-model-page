import React from "react";
import { getImageByKey } from "../../assets/images/imageManifest";

export interface ServiceRowProps {
  imageKey: string;
  title: string;
  description: string;
  imageRight?: boolean;
  imagePosition?: string;
}

export const ServiceRow: React.FC<ServiceRowProps> = ({
  imageKey,
  title,
  description,
  imageRight = false,
  imagePosition,
}) => {
  const imgData = getImageByKey(imageKey);

  // Default to object-top for portrait photos to prevent cutting off heads, and object-center for landscape
  const defaultPosition = imgData.orientation === "portrait" ? "object-top" : "object-center";
  const positionClass = imagePosition || defaultPosition;

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center py-10 md:py-14`}>
      {/* Image Column */}
      <div className={`aspect-[4/3] w-full overflow-hidden rounded-xl bg-stone ${imageRight ? "md:order-2" : "md:order-1"}`}>
        <img
          src={imgData.src}
          alt={imgData.alt}
          loading="lazy"
          className={`w-full h-full object-cover ${positionClass}`}
        />
      </div>

      {/* Text Column */}
      <div className={`space-y-4 text-left ${imageRight ? "md:order-1" : "md:order-2"}`}>
        <h3 className="text-xl md:text-2xl font-heading font-medium text-ink leading-[1.15]">
          {title}
        </h3>
        <p className="text-base font-body text-ink/80 leading-[1.6]">
          {description}
        </p>
      </div>
    </div>
  );
};

export default ServiceRow;
