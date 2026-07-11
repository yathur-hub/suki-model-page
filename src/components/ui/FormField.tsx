import React from "react";

export interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  required = false,
  children,
  className = "",
  id,
}) => {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      <label htmlFor={id} className="text-[13px] font-body font-medium uppercase tracking-[0.08em] text-ink/70">
        {label}
        {required && <span className="text-caramel ml-1" title="Pflichtfeld">*</span>}
      </label>
      
      <div className="relative">
        {children}
      </div>

      {error && (
        <p id={id ? `${id}-error` : undefined} className="text-xs font-body text-caramel mt-1 leading-normal">
          {error}
        </p>
      )}
    </div>
  );
};

export default FormField;
