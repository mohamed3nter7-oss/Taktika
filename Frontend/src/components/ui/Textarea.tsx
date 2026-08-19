"use client";

import type { TextareaHTMLAttributes } from "react";
import { controlClass } from "./Field";
import { cn } from "@/lib/utils/cn";

export function Textarea({
  className,
  rows = 4,
  ...rest
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea rows={rows} className={cn(controlClass, "py-2.5", className)} {...rest} />
  );
}
