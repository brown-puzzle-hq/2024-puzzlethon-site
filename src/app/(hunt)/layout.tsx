import "~/styles/globals.css";
import { HuntTopNav } from "../nav/HuntTopNav";
import { Toaster } from "@/components/ui/toaster";
import { HuntTopNavSpacer } from "../nav/HuntTopNavSpacer";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <HuntTopNav />
      <HuntTopNavSpacer />
      <main className="flex min-h-[calc(100vh-80px)]">
        {children}
      </main>
      <Toaster />
    </>
  );
}
