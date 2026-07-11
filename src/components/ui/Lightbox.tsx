import React, { useEffect, useRef } from "react";
import { PortfolioImage } from "../../assets/images/imageManifest";

export interface LightboxProps {
  image: PortfolioImage;
  imagesList: PortfolioImage[];
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Lightbox: React.FC<LightboxProps> = ({
  image,
  imagesList,
  onClose,
  onPrev,
  onNext,
}) => {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const previousActiveElement = useRef<HTMLElement | null>(null);

  // Store the active element on mount to restore on unmount
  useEffect(() => {
    previousActiveElement.current = document.activeElement as HTMLElement;
    
    // Focus the close button when the lightbox opens
    closeButtonRef.current?.focus();

    // Scroll lock on <body>
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = "";
      // Restore focus
      if (previousActiveElement.current) {
        previousActiveElement.current.focus();
      }
    };
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (event.key === "ArrowLeft") {
        onPrev();
      } else if (event.key === "ArrowRight") {
        onNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  // Focus trap within the Lightbox
  useEffect(() => {
    const handleTabTrap = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !containerRef.current) return;

      const focusableElements = containerRef.current.querySelectorAll(
        'button, [tabindex]:not([tabindex="-1"])'
      );
      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    window.addEventListener("keydown", handleTabTrap);
    return () => {
      window.removeEventListener("keydown", handleTabTrap);
    };
  }, []);

  // Click outside the image
  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-ink/92 flex flex-col items-center justify-between p-4 md:p-8"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label="Bildergalerie Vollansicht"
    >
      {/* Top Bar with Close Button */}
      <div className="w-full flex justify-end z-10">
        <button
          ref={closeButtonRef}
          onClick={onClose}
          className="text-bone/80 hover:text-bone p-3 rounded-full hover:bg-bone/10 transition-colors focus-visible:ring-2 focus-visible:ring-bone"
          aria-label="Lightbox schliessen"
        >
          {/* X-Icon Inline SVG */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
      </div>

      {/* Main Image and Navigation Area */}
      <div className="relative flex-1 w-full flex items-center justify-center max-w-5xl">
        {/* Previous Button */}
        {imagesList.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onPrev();
            }}
            className="absolute left-0 md:left-4 z-10 text-bone/80 hover:text-bone p-3 rounded-full hover:bg-bone/10 transition-colors focus-visible:ring-2 focus-visible:ring-bone"
            aria-label="Vorheriges Bild"
          >
            {/* Left Chevron SVG */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
          </button>
        )}

        {/* Center Image */}
        <div className="max-h-[75vh] max-w-full flex flex-col items-center select-none px-12 md:px-16" onClick={(e) => e.stopPropagation()}>
          <img
            src={image.src}
            alt={image.alt}
            className="max-h-[70vh] max-w-full object-contain rounded-lg shadow-2xl"
          />
        </div>

        {/* Next Button */}
        {imagesList.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onNext();
            }}
            className="absolute right-0 md:right-4 z-10 text-bone/80 hover:text-bone p-3 rounded-full hover:bg-bone/10 transition-colors focus-visible:ring-2 focus-visible:ring-bone"
            aria-label="Nächstes Bild"
          >
            {/* Right Chevron SVG */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </button>
        )}
      </div>

      {/* Caption at the bottom */}
      <div className="w-full text-center max-w-2xl py-4 z-10 select-none" onClick={(e) => e.stopPropagation()}>
        <p className="font-body text-sm text-bone/70 leading-relaxed px-4">
          {image.alt}
        </p>
      </div>
    </div>
  );
};

export default Lightbox;
