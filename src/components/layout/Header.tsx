import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import MegaMenu from "./MegaMenu";

export const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const isFirstRender = useRef(true);

  const handleToggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleCloseMenu = () => {
    setMenuOpen(false);
  };

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    if (!menuOpen) {
      menuButtonRef.current?.focus();
    }
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 h-20 bg-bone border-b border-taupe/40 flex items-center">
      <div className="w-full max-w-[1200px] mx-auto px-5 md:px-10 flex items-center justify-between">
        {/* Left: Premium Monogram Logo */}
        <Link
          to="/"
          onClick={handleCloseMenu}
          className="flex items-center transition-opacity hover:opacity-80"
          aria-label="Startseite"
        >
          <img
            src="https://raw.githubusercontent.com/yathur-hub/sukarsan-Model-bilder/main/logo_monogram_sk_premium.svg"
            alt="Sukarsan Kathirgamanathan Logo"
            referrerPolicy="no-referrer"
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Right: Unified Hamburger Menu Button for both Desktop & Mobile */}
        <div className="flex items-center">
          <button
            ref={menuButtonRef}
            onClick={handleToggleMenu}
            className="inline-flex items-center gap-2.5 py-3 px-3 text-ink hover:text-caramel transition-colors focus-visible:ring-2 focus-visible:ring-umber focus-visible:outline-none"
            aria-expanded={menuOpen}
            aria-controls="mega-navigation-menu"
            aria-label={menuOpen ? "Menü schliessen" : "Menü öffnen"}
          >
            {menuOpen && (
              <span className="font-mono text-xs uppercase tracking-widest font-medium">
                Schliessen
              </span>
            )}
            {menuOpen ? (
              // X-Icon as Inline SVG
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[18px] h-[18px]"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            ) : (
              // Hamburger-Icon as Inline SVG
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-[18px] h-[18px]"
              >
                <line x1="4" y1="12" x2="20" y2="12"></line>
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="4" y1="18" x2="20" y2="18"></line>
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Full-screen Editorial Mega Menu Overlay */}
      <MegaMenu
        isOpen={menuOpen}
        onClose={handleCloseMenu}
      />
    </header>
  );
};

export default Header;
