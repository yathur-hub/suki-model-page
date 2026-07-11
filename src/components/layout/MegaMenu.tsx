import React, { useEffect, useRef } from "react";
import { NavLink, useNavigate, Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { getImageByKey } from "../../assets/images/imageManifest";
import { usePrefersReducedMotion } from "./PageTransition";

interface MegaMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const menuRef = useRef<HTMLDivElement>(null);
  const prefersReduced = usePrefersReducedMotion();

  // Retrieve an elegant editorial portrait for the visual highlight card
  const featuredPortrait = getImageByKey("portrait-editorial-01");

  const navItems = [
    { number: "01", name: "Portfolio", path: "/portfolio", subtitle: "Ausgewählte Fotostrecken" },
    { number: "02", name: "Modeling", path: "/modeling", subtitle: "Einsatzbereiche & Services" },
    { number: "03", name: "Über mich", path: "/about", subtitle: "Werdegang & Arbeitsweise" },
    { number: "04", name: "Modeldaten", path: "/modeldaten", subtitle: "Masse & Sedcard-Download" },
    { number: "05", name: "Kontakt", path: "/kontakt", subtitle: "Buchungsanfragen & Castings" },
  ];

  // Quick Metrics (Modeldaten) for the quick stats column
  const quickStats = [
    { label: "Grösse", value: "180 cm" },
    { label: "Konfektion", value: "L / 50" },
    { label: "Schuhgrösse", value: "43" },
    { label: "Haare / Augen", value: "Schwarz / Braun" },
    { label: "Wohnort", value: "Bern, Schweiz" },
  ];

  // Scroll lock on <body> when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Escape key closes menu
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  // Focus trap when menu is open
  useEffect(() => {
    if (!isOpen) return;

    const timer = setTimeout(() => {
      const focusableElements = menuRef.current?.querySelectorAll(
        'a[href], button, [tabindex]:not([tabindex="-1"])'
      );
      if (!focusableElements || focusableElements.length === 0) return;

      const firstElement = focusableElements[0] as HTMLElement;
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

      firstElement.focus();

      const handleTabTrap = (e: KeyboardEvent) => {
        if (e.key !== "Tab") return;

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
    }, 100);

    return () => clearTimeout(timer);
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          id="mega-navigation-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Bildergalerie Vollansicht & Hauptnavigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="fixed inset-0 top-20 z-40 bg-ink text-bone overflow-y-auto flex flex-col justify-start md:justify-center border-t border-taupe/20"
        >
          <div className="w-full max-w-[1200px] mx-auto px-5 md:px-10 py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            
            {/* COLUMN 1: Editorial Highlight Image (Lg: 4/12 width) - Hidden on Mobile */}
            <motion.div 
              initial={{ opacity: 0, y: prefersReduced ? 0 : 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prefersReduced ? 0 : 0.1, duration: prefersReduced ? 0.05 : 0.4 }}
              className="hidden lg:block lg:col-span-4 space-y-4"
            >
              <div className="relative group aspect-[3/4] overflow-hidden border border-taupe/30 bg-ink/50">
                <img
                  src={featuredPortrait.src}
                  alt={featuredPortrait.alt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover grayscale brightness-90 hover:brightness-100 hover:scale-105 transition-all duration-700 ease-out"
                />
                {/* Visual border accent */}
                <div className="absolute inset-4 border border-bone/10 pointer-events-none group-hover:border-bone/30 transition-all duration-500"></div>
              </div>
              <div className="space-y-1">
                <p className="font-heading italic text-lg text-caramel">Sukarsan Kathirgamanathan</p>
                <p className="font-mono text-xs tracking-widest text-stone uppercase">Professionelles Model aus Bern</p>
              </div>
            </motion.div>

            {/* COLUMN 2: Main Navigation List (Lg: 5/12 width) */}
            <nav aria-label="Hauptnavigation" className="col-span-1 lg:col-span-5 space-y-6 md:space-y-8">
              <p className="font-mono text-xs tracking-widest text-stone uppercase border-b border-taupe/20 pb-2">
                Navigation
              </p>
              <ul className="space-y-4 md:space-y-5">
                {navItems.map((item, idx) => (
                  <motion.li
                    key={item.path}
                    initial={{ opacity: 0, x: prefersReduced ? 0 : -15 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: prefersReduced ? 0 : 0.05 * idx + 0.1, duration: prefersReduced ? 0.05 : 0.3 }}
                  >
                    <NavLink
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `group flex items-baseline gap-4 md:gap-6 py-1 transition-all duration-300 ${
                          isActive ? "text-caramel" : "text-bone hover:text-caramel"
                        }`
                      }
                    >
                      <span className="font-mono text-xs md:text-sm text-stone group-hover:text-caramel transition-colors">
                        {item.number}
                      </span>
                      <div className="flex flex-col">
                        <span className="font-heading text-2xl md:text-3xl font-light tracking-wide leading-tight">
                          {item.name}
                        </span>
                        <span className="font-body text-xs md:text-sm text-stone group-hover:text-bone/70 transition-colors mt-0.5 font-light">
                          {item.subtitle}
                        </span>
                      </div>
                    </NavLink>
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* COLUMN 3: Quick Stats & Booking (Lg: 3/12 width) */}
            <motion.div
              initial={{ opacity: 0, y: prefersReduced ? 0 : 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: prefersReduced ? 0 : 0.4, duration: prefersReduced ? 0.05 : 0.4 }}
              className="col-span-1 lg:col-span-3 space-y-8"
            >
              {/* Quick Metrics */}
              <div className="space-y-4">
                <p className="font-mono text-xs tracking-widest text-stone uppercase border-b border-taupe/20 pb-2">
                  Modeldaten
                </p>
                <dl className="grid grid-cols-2 gap-y-3 gap-x-2 text-sm">
                  {quickStats.map((stat) => (
                    <React.Fragment key={stat.label}>
                      <dt className="font-body text-stone font-light">{stat.label}</dt>
                      <dd className="font-mono text-bone text-right font-medium">{stat.value}</dd>
                    </React.Fragment>
                  ))}
                </dl>
              </div>

              {/* Call to Actions */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    navigate("/kontakt");
                  }}
                  className="w-full bg-caramel hover:bg-caramel/90 text-ink font-body text-sm font-medium tracking-widest uppercase py-3.5 px-4 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-caramel"
                >
                  Verfügbarkeit anfragen
                </button>
                <button
                  onClick={() => {
                    onClose();
                    navigate("/modeldaten");
                  }}
                  className="w-full bg-transparent hover:bg-bone/5 text-bone border border-taupe/40 hover:border-bone/60 font-body text-xs font-medium tracking-widest uppercase py-3 px-4 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bone"
                >
                  Sedcard ansehen
                </button>
              </div>

              {/* Footer / Meta Links */}
              <div className="pt-4 space-y-3 text-xs border-t border-taupe/20">
                <div className="flex gap-4 font-mono text-stone">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-caramel transition-colors"
                  >
                    Instagram
                  </a>
                  <span>/</span>
                  <span className="text-stone/60">Bern, CH</span>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-1 font-body text-xs text-stone/80">
                  <Link to="/impressum" onClick={onClose} className="hover:text-caramel transition-colors">
                    Impressum
                  </Link>
                  <Link to="/datenschutz" onClick={onClose} className="hover:text-caramel transition-colors">
                    Datenschutz
                  </Link>
                </div>
              </div>
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MegaMenu;
