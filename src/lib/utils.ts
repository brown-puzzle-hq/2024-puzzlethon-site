import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(time: any) {
  if (!time) {
    return "";
  } else if (typeof time === "string") {
    time = new Date(time);
  }
  return time.toLocaleString("en-US");
}
