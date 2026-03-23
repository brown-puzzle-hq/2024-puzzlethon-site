import "~/styles/globals.css";
import Link from "next/link";
import { Toaster } from "@/components/ui/toaster";
import { HuntTopNavSpacer } from "../nav/HuntTopNavSpacer";
import { auth } from "~/server/auth/auth";
import { LogoutButton } from "../nav/LogoutButton";

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const session = await auth();
  return (
    <>
      <nav className="fixed z-50 flex w-full justify-between bg-darkblue p-4">
        <div className="flex space-x-4 text-white">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/map" className="hover:underline">
            Map
          </Link>
          <Link href="/puzzle" className="hover:underline">
            Puzzles
          </Link>
          <Link href="/teams" className="hover:underline">
            Teams
          </Link>
          <Link href="/feedback" className="hover:underline">
            Feedback
          </Link>
        </div>
        <div className="flex space-x-4 text-white">
          {session?.user?.id ? (
            <>
              <Link
                href={`/teams/${session.user.username}`}
                className="hover:underline"
              >
                {session.user.displayName}
              </Link>
              {session?.user?.role === "admin" && (
                <Link href="/admin" className="hover:underline">
                  Admin
                </Link>
              )}
              <LogoutButton />
            </>
          ) : (
            <Link href="/login" className="hover:underline">
              Login
            </Link>
          )}
        </div>
      </nav>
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
            href="http://brownpuzzleclub.com/"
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
