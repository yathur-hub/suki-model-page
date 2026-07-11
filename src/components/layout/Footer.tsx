import React from "react";
import { Link } from "react-router-dom";

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-stone text-ink border-t border-taupe/40 py-12">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left Side: Copyright */}
        <div className="text-sm font-body text-ink/80 text-center md:text-left">
          &copy; {currentYear} Sukarsan Kathirgamanathan. Model aus Bern, Schweiz.
        </div>

        {/* Right Side: Links */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-sm font-body text-ink/80">
          <Link
            to="/impressum"
            className="hover:text-caramel transition-colors underline-offset-4 hover:underline"
          >
            Impressum
          </Link>
          <span className="text-taupe" aria-hidden="true">
            &middot;
          </span>
          <Link
            to="/datenschutz"
            className="hover:text-caramel transition-colors underline-offset-4 hover:underline"
          >
            Datenschutz
          </Link>
          <span className="text-taupe" aria-hidden="true">
            &middot;
          </span>
          <Link
            to="/kontakt"
            className="hover:text-caramel transition-colors underline-offset-4 hover:underline"
          >
            Kontakt
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
