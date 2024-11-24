import { auth } from "@/auth";
import Link from "next/link";
import Image from "next/image";
import Countdown from "./Countdown";
import { HUNT_END_TIME, HUNT_START_TIME } from "~/hunt.config";
export const dynamic = "force-dynamic";

export default async function Home() {
  const session = await auth();

  return (
    <div className="flex grow flex-col items-center justify-center bg-green-700">
      <div className="w-2/3 flex flex-col justify-center items-center relative">
        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-green-900 via-lime-400 to-green-900 rounded-lg blur-xl opacity-85
          group-hover:opacity-100 transition duration-400"></div>
              <Image
                // Need this to be centered
                src="/home/maze_hunt.png"
                alt="Maze Hunt"
                width={700}
                height={6700}
                className="relative pointer-events-none"
                priority={true}
              />
        </div>
        <div className="flex flex-col items-center justify-center">
          {new Date() > HUNT_END_TIME ? (
            <div className="flex flex-col items-center">
              <p>The hunt has ended.</p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              {session?.user?.id ? (
                <p>Welcome {session.user.displayName}!</p>
              ) : (
                <p>
                  New to the hunt?{" "}
                  <Link
                    href="/register"
                    className="text-blue-600 hover:underline"
                  >
                    Register
                  </Link>
                </p>
              )}
              <Countdown targetDate={HUNT_START_TIME} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
