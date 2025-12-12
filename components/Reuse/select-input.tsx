"use client";

import * as React from "react";
import { ChevronDown } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
// Assuming InputGroup is still imported and acts as the structural wrapper
import { InputGroup } from "../ui/input-group"; 
// Assuming cn utility is available if you use it in other components

interface SelectOption {
    label: string;
    value: string;
}

interface SelectInputProps {
  label: string;
  options: SelectOption[];
  value?: string;
  onValueChange?: (value: string) => void;
}

// Helper function for conditional class names (assuming standard cn utility)
const cn = (...classes: (string | boolean | undefined | null)[]) => classes.filter(Boolean).join(' ');

export function FloatingSelect({ label, options, value, onValueChange }: SelectInputProps) {
  // Use controlled state if value/onValueChange are provided, otherwise use internal state.
  const [selected, setSelected] = React.useState<string>(value || "");

  // Update internal state if value prop changes externally
  React.useEffect(() => {
    if (value !== undefined) {
      setSelected(value);
    }
  }, [value]);

  const handleValueChange = (newValue: string) => {
    setSelected(newValue);
    if (onValueChange) {
      onValueChange(newValue);
    }
  };

  // Generate a safe and truly unique ID for the input and label association.
  const safeLabel = label ?? '';
  const uniqueId = `floating-select-${safeLabel.toLowerCase().replace(/\s/g, "-")}`;
  
  // Find the currently selected label to display in the input field
  const selectedLabel = options.find((o) => o.value === selected)?.label || "";

  // Determines if the label should be floating (i.e., if a value is selected)
  const isFloating = !!selectedLabel;

  return (
    // InputGroup acts as the structural container
    <InputGroup className="relative w-[200px]">

      {/* 1. The Visual Field (Input with Floating Label) */}
      <div className="relative">
        <input
          // Display the selected value here
          value={selectedLabel}
          type="text"
          id={uniqueId}
          readOnly // Essential for a custom select
          className="block rounded-sm px-2.5 pb-2 pt-4 w-full text-sm text-heading bg-neutral-secondary-medium border border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer"
          placeholder=" "
        />
        <label
          htmlFor={uniqueId}
          className={cn(
            "absolute text-sm text-gray-500 duration-300 transform origin-[0] start-2.5 transition-all pointer-events-none",
            "peer-focus:scale-75 peer-focus:-translate-y-3 peer-focus:text-fg-brand",
            // Apply floating state if value is selected OR if input is focused
            isFloating 
              ? "scale-75 -translate-y-3" // Floating position
              : "scale-100 translate-y-2.5" // Placeholder position
          )}
        >
          {label}
        </label>
      </div>

      {/* 2. The Functional Trigger (Invisible SelectTrigger) */}
      {/* Highest z-index (z-20) to reliably capture clicks over the input and label (z-10). */}
      <Select value={selected} onValueChange={handleValueChange}>
        <SelectTrigger className="absolute inset-0 opacity-0 cursor-pointer p-0 z-20" /> 
        <SelectValue className="sr-only" />
        <SelectContent>
          <SelectGroup>
            <SelectLabel>{label}</SelectLabel>
            {options.map((opt) => (
              <SelectItem key={opt.value} value={opt.value}>
                {opt.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>

      {/* 3. The Visual Icon */}
      {/* pointer-events-none is crucial so clicks pass through to the SelectTrigger (z-20) */}
      <span className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none z-10">
        <ChevronDown className="w-4 h-4 text-gray-500" />
      </span>
    </InputGroup>
  );
}