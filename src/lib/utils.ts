import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useTheme } from "@/components/theme-provider";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function isDark(){
  const {theme} = useTheme();
  const isDark =
  theme === "dark" ||
  (theme === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches);
  
  return isDark;
}