import React from "react";

export type ButtonVariant = "primary" | "secondary" | "text-link";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = "primary",
  children,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyle = "inline-flex items-center justify-center font-body font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-bone disabled:opacity-50 disabled:cursor-not-allowed";
  
  let variantStyle = "";
  switch (variant) {
    case "primary":
      variantStyle = "bg-umber text-bone rounded px-6 py-3 hover:bg-caramel";
      break;
    case "secondary":
      variantStyle = "bg-transparent border border-umber text-umber rounded px-6 py-3 hover:bg-umber/8";
      break;
    case "text-link":
      variantStyle = "bg-transparent text-ink underline-offset-4 hover:underline hover:text-caramel p-0";
      break;
  }

  return (
    <button
      className={`${baseStyle} ${variantStyle} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
