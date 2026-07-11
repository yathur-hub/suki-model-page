import React from "react";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ children, className = "", ...props }) => {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-taupe/20 px-3 py-1 text-sm font-body font-normal text-ink ${className}`}
      {...props}
    >
      {children}
    </span>
  );
};

export default Badge;
