import "~/styles/globals.css";
import { HuntTopNav } from "../nav/HuntTopNav";
import { Toaster } from "@/components/ui/toaster";
import { HuntTopNavSpacer } from "../nav/HuntTopNavSpacer";
import Link from "next/link";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <HuntTopNav />
      <HuntTopNavSpacer />
      <main className="to-dark-blue flex min-h-[calc(100vh-80px-2em)] bg-gradient-to-t from-slate-500 text-white">
        {children}
      </main>
      <Toaster />
      <footer className="py-2 text-center text-xs text-white">
        <p>
          Having a good time? Want support more puzzlehunts like this in the
          future? Consider{" "}
          <Link
            href="https://bbis.advancement.brown.edu/BBPhenix/give-now?did=05732af4-d994-4d40-bcd6-fb42d07b6eab"
            className="text-blue-300 hover:underline"
          >
            donating
          </Link>{" "}
          to your friendly neighborhood{" "}
          <Link
            href="http://brownpuzzle.club/"
            className="text-blue-300 hover:underline"
          >
            puzzle club
          </Link>
          .
        </p>
      </footer>
    </>
  );
}
