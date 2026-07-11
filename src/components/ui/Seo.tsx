// src/components/ui/Seo.tsx
import React, { useEffect } from "react";
import { SITE_URL } from "../../config/siteConfig";
import { getImageByKey } from "../../assets/images/imageManifest";

export interface SeoProps {
  title: string;
  description: string;
  canonicalPath: string;
  ogImage?: string;
  noIndex?: boolean;
}

export const Seo: React.FC<SeoProps> = ({
  title,
  description,
  canonicalPath,
  ogImage,
  noIndex = false,
}) => {
  useEffect(() => {
    // 1. Set document title
    document.title = title;

    // Helper to set/update meta tags
    const setMetaTag = (attrName: string, attrVal: string, contentVal: string) => {
      let element = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute(attrName, attrVal);
        document.head.appendChild(element);
      }
      element.setAttribute("content", contentVal);
    };

    // Helper to remove meta tags
    const removeMetaTag = (attrName: string, attrVal: string) => {
      const element = document.querySelector(`meta[${attrName}="${attrVal}"]`);
      if (element) {
        element.remove();
      }
    };

    // 2. Set meta description
    setMetaTag("name", "description", description);

    // 3. Set robots noindex if required
    if (noIndex) {
      setMetaTag("name", "robots", "noindex, nofollow");
    } else {
      removeMetaTag("name", "robots");
    }

    // 4. Canonical URL
    const fullCanonicalUrl = `${SITE_URL}${canonicalPath === "/" ? "" : canonicalPath}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement("link");
      canonicalLink.setAttribute("rel", "canonical");
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute("href", fullCanonicalUrl);

    // 5. Open Graph & Twitter Metatags
    // Determine the OG Title: remove suffix ' – Sukarsan Kathirgamanathan' if present in the main title
    const suffix = " – Sukarsan Kathirgamanathan";
    const ogTitleValue = title.endsWith(suffix)
      ? title.substring(0, title.length - suffix.length)
      : title;

    setMetaTag("property", "og:title", ogTitleValue);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:type", "website");
    setMetaTag("property", "og:url", fullCanonicalUrl);
    setMetaTag("property", "og:locale", "de_CH");
    setMetaTag("name", "twitter:card", "summary_large_image");

    // Determine OG Image:
    // TODO: dediziertes 1200x630px Social-Sharing-Bild ergänzen, sobald verfügbar
    let imageUrl = ogImage;
    if (!imageUrl) {
      try {
        const fallbackImg = getImageByKey("outdoor-hero-weitwinkel-01");
        imageUrl = fallbackImg.src;
      } catch (e) {
        imageUrl = "";
      }
    }
    if (imageUrl) {
      setMetaTag("property", "og:image", imageUrl);
    }

    // Cleanup logic is not strictly needed as these tags persist across SPA navigation and get updated by subsequent Page SEO mounts.
  }, [title, description, canonicalPath, ogImage, noIndex]);

  return null; // This component handles side-effects in head and renders nothing
};

export default Seo;
