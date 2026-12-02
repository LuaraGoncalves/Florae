import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const difficultyLabels = {
  EASY: "Fácil",
  MEDIUM: "Médio",
  HARD: "Difícil"
} as const;

export const difficultyStyles = {
  EASY: "bg-moss text-primary",
  MEDIUM: "bg-sand text-primary",
  HARD: "bg-[#f6e3d4] text-[#8a4a1f]"
} as const;
