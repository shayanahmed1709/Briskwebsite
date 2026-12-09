"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import {
  useEffect,
  useCallback,
  useRef,
  useState,
  type InputHTMLAttributes,
} from "react";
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
  onBlur,
  onFocus,
  style,
  ...props
}: SmoothInputProps) {
  const [internalValue, setInternalValue] = useState(defaultValue ?? "");
  const inputRef = useRef<HTMLInputElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const caretX = useMotionValue(0);
  const caretOpacity = useMotionValue(0);
  const prefersReducedMotion = useReducedMotion();
  const springCaretX = useSpring(
    caretX,
    prefersReducedMotion
      ? { stiffness: 10000, damping: 100 }
      : { stiffness: 500, damping: 30, mass: 0.5 },
  );
  const isControlled = value !== undefined;
  const inputValue = isControlled ? String(value) : internalValue;

  const updateCaret = useCallback((input: HTMLInputElement) => {
    const measure = measureRef.current;
    if (!measure || document.activeElement !== input) {
      caretOpacity.set(0);
      return;
    }

    const styles = window.getComputedStyle(input);
    measure.style.font = styles.font;
    measure.style.letterSpacing = styles.letterSpacing;
    measure.textContent = input.value.slice(0, input.selectionStart ?? input.value.length);
    const paddingLeft = Number.parseFloat(styles.paddingLeft) || 0;
    const caretPosition = measure.offsetWidth + paddingLeft - input.scrollLeft;
    const maxX = input.clientWidth - (Number.parseFloat(styles.paddingRight) || 0);
    caretX.set(Math.max(paddingLeft, Math.min(caretPosition, maxX)));
    caretOpacity.set(1);
  }, [caretOpacity, caretX]);

  useEffect(() => {
    const input = inputRef.current;
    if (!input || document.activeElement !== input) return;
    requestAnimationFrame(() => updateCaret(input));
  }, [inputValue, updateCaret]);

  return (
    <div
      className={cn(
        "relative w-full rounded-full border border-white/20 bg-white/10 transition-colors focus-within:border-brisk-cyan",
        wrapperClassName,
      )}
    >
      <input
        {...props}
        ref={inputRef}
        value={inputValue}
        onChange={(event) => {
          if (!isControlled) setInternalValue(event.target.value);
          onChange?.(event);
          const input = event.currentTarget;
          requestAnimationFrame(() => updateCaret(input));
        }}
        onSelect={(event) => updateCaret(event.currentTarget)}
        onScroll={(event) => updateCaret(event.currentTarget)}
        onFocus={(event) => {
          onFocus?.(event);
          const input = event.currentTarget;
          requestAnimationFrame(() => updateCaret(input));
        }}
        onBlur={(event) => {
          caretOpacity.set(0);
          onBlur?.(event);
        }}
        className={cn(
          "relative z-10 w-full rounded-full bg-transparent px-4 py-3 font-body text-sm text-white outline-none placeholder:text-white/40",
          className,
        )}
        style={{ ...style, caretColor: "transparent" }}
      />
      <span
        ref={measureRef}
        aria-hidden="true"
        className="pointer-events-none invisible absolute left-0 top-1/2 whitespace-pre"
      />
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 z-20 h-[1.1em] w-0.5 -translate-y-1/2 rounded-full bg-brisk-cyan"
        style={{ x: springCaretX, opacity: caretOpacity }}
      />
    </div>
  );
}
