import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const dateTimeFormatter = new Intl.DateTimeFormat("en-US", {
  dateStyle: "short",
  timeStyle: "medium",
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatTime(time: any) {
  if (!time) {
    return "";
  }
  if (typeof time === "string") {
    time = new Date(time);
  }
  return dateTimeFormatter.format(time);
}
