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
      <main className="to-dark-blue flex min-h-[calc(100vh-80px)] bg-gradient-to-t from-slate-500 text-white">
        {children}
      </main>
      <Toaster />
    </>
  );
}
