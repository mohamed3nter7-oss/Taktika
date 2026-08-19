"use client";

import { useState, type InputHTMLAttributes } from "react";
import { inputClass } from "./Field";
import { cn } from "@/lib/utils/cn";

/**
 * One password field with a reveal toggle, and deliberately no confirm field.
 *
 * A confirm field catches typos that revealing the text catches better, while
 * doubling the typing on a mobile keyboard — which is most of this audience
 * (PRD §5.4). Reveal is the accessible version of the same safeguard.
 */
export function PasswordInput({
  className,
  showLabel,
  hideLabel,
  ...rest
}: InputHTMLAttributes<HTMLInputElement> & {
  showLabel: string;
  hideLabel: string;
}) {
  const [visible, setVisible] = useState(false);

  return (
    <div className="relative">
      <input
        type={visible ? "text" : "password"}
        // pe-* not pr-*: the toggle sits at the inline end, which is the LEFT
        // edge in Arabic.
        className={cn(inputClass, "pe-24", className)}
        {...rest}
      />
      <button
        type="button"
        onClick={() => setVisible((current) => !current)}
        // The control it acts on is adjacent and labelled; the button says what
        // it will do, which is what the state change needs to communicate.
        aria-pressed={visible}
        className={cn(
          "absolute inset-y-1 end-1 rounded-sm px-3 text-xs font-medium",
          "text-muted hover:text-text hover:bg-surface transition-colors",
        )}
      >
        {visible ? hideLabel : showLabel}
      </button>
    </div>
  );
}
