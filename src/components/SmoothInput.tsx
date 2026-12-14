"use client";

import { useState, type InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type SmoothInputProps = InputHTMLAttributes<HTMLInputElement> & {
  wrapperClassName?: string;
};

export default function SmoothInput({
  className,
  wrapperClassName,
  value,
  defaultValue,
  onChange,
  style,
  ...props
}: SmoothInputProps) {
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const isControlled = value !== undefined;
  const inputValue = isControlled ? String(value) : internalValue;

  return (
    <div
      className={cn(
        "relative w-full rounded-full border border-white/20 bg-white/10 transition-colors focus-within:border-brisk-cyan",
        wrapperClassName,
      )}
    >
      <input
        {...props}
        value={inputValue}
        onChange={(event) => {
          if (!isControlled) setInternalValue(event.target.value);
          onChange?.(event);
        }}
        className={cn(
          "relative z-10 w-full rounded-full bg-transparent px-4 py-3 font-body text-sm text-white outline-none placeholder:text-white/40",
          className,
        )}
        style={style}
      />
    </div>
  );
}
