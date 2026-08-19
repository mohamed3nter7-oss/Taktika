"use client";

import type { InputHTMLAttributes } from "react";
import { inputClass } from "./Field";
import { cn } from "@/lib/utils/cn";

export function TextInput({
  className,
  ...rest
}: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputClass, className)} {...rest} />;
}
