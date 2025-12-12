"use client";

import React from "react";
import clsx from "clsx";

interface FloatingSelectProps
  extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { label: string; value: string }[];
}

const FloatingSelect = React.forwardRef<HTMLSelectElement, FloatingSelectProps>(
  ({ label, error, options, className, value, ...props }, ref) => {
    const hasValue = value !== "" && value !== undefined;

    return (
      <div className="relative w-full">
        <select
          ref={ref}
          value={value}
          {...props}
          className={clsx(
            "block w-full px-2.5 pt-4 pb-2 rounded-sm text-sm",
            "bg-neutral-secondary-medium border border-default-medium text-heading",
            "focus:outline-none focus:ring-0 focus:border-brand peer appearance-none",
            className
          )}
        >
          <option value="" disabled hidden></option>

          {options.map((opt,i) => (
            <option key={i} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
 <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#B9B9B9"      
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="6 9 12 15 18 9" /> {/* ▼ arrow */}
          </svg>
        </span>
        <label
          className={clsx(
            "absolute left-2.5 top-3 text-sm text-gray-500 z-10 origin-[0] transform duration-300",
            "peer-focus:-translate-y-3 peer-focus:scale-75 peer-focus:text-fg-brand",
            hasValue && "-translate-y-3 scale-75"
          )}
        >
          {label}
        </label>

        {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
      </div>
    );
  }
);

FloatingSelect.displayName = "FloatingSelect";
export default FloatingSelect;
