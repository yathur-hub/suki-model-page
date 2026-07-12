import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { usePrefersReducedMotion } from "../layout/PageTransition";

// Hook to detect mobile screens to automatically reduce motion range for performance
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
}

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: "fade" | "fade-up" | "fade-down" | "fade-left" | "fade-right" | "scale";
  duration?: number; // defaults to 0.6s (600ms)
  delay?: number; // delay before animation starts
  threshold?: number; // viewport threshold (0 to 1)
  className?: string;
  as?: any;
}

export const ScrollReveal: React.FC<ScrollRevealProps> = ({
  children,
  variant = "fade-up",
  duration = 0.6,
  delay = 0,
  threshold = 0.1,
  className = "",
  as = "div",
}) => {
  const prefersReduced = usePrefersReducedMotion();
  const isMobile = useIsMobile();

  const yOffset = isMobile ? 12 : 24;
  const xOffset = isMobile ? 12 : 24;

  const motionVariants = {
    hidden: {
      opacity: 0,
      y: variant === "fade-up" ? yOffset : variant === "fade-down" ? -yOffset : 0,
      x: variant === "fade-left" ? xOffset : variant === "fade-right" ? -xOffset : 0,
      scale: variant === "scale" ? (isMobile ? 0.99 : 0.97) : 1,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
    },
  };

  const Component = motion[as as keyof typeof motion] || motion.div;

  return (
    <Component
      variants={prefersReduced ? undefined : motionVariants}
      initial={prefersReduced ? undefined : "hidden"}
      whileInView={prefersReduced ? undefined : "visible"}
      viewport={{ once: true, amount: threshold }}
      transition={{
        duration: prefersReduced ? 0.05 : duration,
        delay: prefersReduced ? 0 : delay,
        ease: [0.25, 0.1, 0.25, 1.0], // smooth premium ease-in-out-like cubic bezier
      }}
      className={className}
    >
      {children}
    </Component>
  );
};

interface ScrollRevealContainerProps {
  children: React.ReactNode;
  staggerDelay?: number; // default stagger amount between children
  delay?: number;
  threshold?: number;
  className?: string;
  as?: any;
}

export const ScrollRevealContainer: React.FC<ScrollRevealContainerProps> = ({
  children,
  staggerDelay = 0.1,
  delay = 0,
  threshold = 0.05,
  className = "",
  as = "div",
}) => {
  const prefersReduced = usePrefersReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: staggerDelay,
        delayChildren: delay,
      },
    },
  };

  const Component = motion[as as keyof typeof motion] || motion.div;

  return (
    <Component
      variants={prefersReduced ? undefined : containerVariants}
      initial={prefersReduced ? undefined : "hidden"}
      whileInView={prefersReduced ? undefined : "visible"}
      viewport={{ once: true, amount: threshold }}
      className={className}
    >
      {children}
    </Component>
  );
};

interface ScrollRevealItemProps {
  children: React.ReactNode;
  variant?: "fade" | "fade-up" | "fade-down" | "fade-left" | "fade-right" | "scale";
  duration?: number;
  className?: string;
}

export const ScrollRevealItem: React.FC<ScrollRevealItemProps> = ({
  children,
  variant = "fade-up",
  duration = 0.6,
  className = "",
}) => {
  const prefersReduced = usePrefersReducedMotion();
  const isMobile = useIsMobile();

  const yOffset = isMobile ? 12 : 24;
  const xOffset = isMobile ? 12 : 24;

  const itemVariants = {
    hidden: {
      opacity: 0,
      y: variant === "fade-up" ? yOffset : variant === "fade-down" ? -yOffset : 0,
      x: variant === "fade-left" ? xOffset : variant === "fade-right" ? -xOffset : 0,
      scale: variant === "scale" ? (isMobile ? 0.99 : 0.97) : 1,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      transition: {
        duration: prefersReduced ? 0.05 : duration,
        ease: [0.25, 0.1, 0.25, 1.0],
      },
    },
  };

  return (
    <motion.div
      variants={prefersReduced ? undefined : itemVariants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default ScrollReveal;
