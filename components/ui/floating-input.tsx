"use client";

import React from "react";
import clsx from "clsx";

interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
  className?: string;
}

export default function FloatingInput({
  label,
  error,
  className,
  ...props
  
}: FloatingInputProps) {
  return (
    <div className="relative w-full">
      {/* Input */}
      <div className="relative">
        <input {...props} type="text" id="email" className="block rounded-sm px-2.5 pb-2 pt-4 w-full text-sm text-heading bg-neutral-secondary-medium border border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
        <label htmlFor="email" className="absolute text-sm text-gray-500 duration-300 transform -translate-y-3 scale-75 top-3 z-10 origin-[0] start-2.5 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">{label}</label>
    </div>
      {error && (
        <p className="text-red-500 text-xs mt-1">
          {error}
        </p>
      )}
    </div>
  );
}
