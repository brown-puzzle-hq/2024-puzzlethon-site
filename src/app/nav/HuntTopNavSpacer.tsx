"use client";
import { usePathname } from "next/navigation";

export function HuntTopNavSpacer() {
  const pathname = usePathname();
  const isHomePage = pathname === "/"; // Adjust this condition based on your actual home page route

  return <div className={`min-h-[80px] ${isHomePage && "bg-pine"}`}></div>;
}
