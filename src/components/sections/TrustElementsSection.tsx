import React from "react";
import Container from "../ui/Container";

export const TrustElementsSection: React.FC = () => {
  return (
    <section className="bg-bone py-8 border-t border-b border-stone/50">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 justify-items-center text-center">
          {/* Point 1 */}
          <div className="flex flex-col sm:flex-row items-center gap-3 max-w-[320px]">
            <div className="w-10 h-10 rounded-full bg-taupe/10 flex items-center justify-center text-umber shrink-0">
              {/* Checkmark Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
            <span className="font-body text-sm font-medium text-ink/90 text-center sm:text-left">
              Vollständige, bestätigte Modeldaten
            </span>
          </div>

          {/* Point 2 */}
          <div className="flex flex-col sm:flex-row items-center gap-3 max-w-[320px]">
            <div className="w-10 h-10 rounded-full bg-taupe/10 flex items-center justify-center text-umber shrink-0">
              {/* User/Person Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            <span className="font-body text-sm font-medium text-ink/90 text-center sm:text-left">
              Direkter persönlicher Kontakt
            </span>
          </div>

          {/* Point 3 */}
          <div className="flex flex-col sm:flex-row items-center gap-3 max-w-[320px]">
            <div className="w-10 h-10 rounded-full bg-taupe/10 flex items-center justify-center text-umber shrink-0">
              {/* Pin Icon */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
            </div>
            <span className="font-body text-sm font-medium text-ink/90 text-center sm:text-left">
              Standort Bern, Anfragen willkommen
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default TrustElementsSection;
