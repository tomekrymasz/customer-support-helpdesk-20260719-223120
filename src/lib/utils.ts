import { type ClassValue, clsx } from "clsx";
import { twilightMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
