import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/** Ensures display titles end with a full stop (or existing terminal punctuation). */
export function ensureFullStop(text) {
  if (text == null || text === "") return text;
  const trimmed = String(text).trimEnd();
  const last = trimmed.slice(-1);
  if (last === "." || last === "?" || last === "!") return text;
  return `${trimmed}.`;
}