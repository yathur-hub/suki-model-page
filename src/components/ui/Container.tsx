import React from "react";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  as?: React.ElementType;
}

export const Container: React.FC<ContainerProps> = ({
  children,
  as: Component = "div",
  className = "",
  ...props
}) => {
  return (
    <Component
      className={`w-full max-w-[1200px] mx-auto px-5 md:px-10 ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Container;
