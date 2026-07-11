import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    // If there's a hash, scroll to that element.
    if (hash) {
      // Remove the '#' from the start of the hash
      const id = hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    
    // Otherwise, scroll to the top of the page immediately
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant" as ScrollBehavior // Use instant to prevent visual lag on transition
    });
  }, [pathname, hash]);

  return null;
}
