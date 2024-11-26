import { auth } from "@/auth";
import Link from "next/link";
import Image from "next/image";
import { SparklesCore } from "~/components/ui/sparkles";
import Countdown from "./Countdown";
import { HUNT_END_TIME, HUNT_START_TIME } from "~/hunt.config";
import { db } from "~/server/db";
import { guesses } from "~/server/db/schema";
import { and, eq } from "drizzle-orm";
export const dynamic = "force-dynamic";

export default async function Home() {
  const session = await auth();
  const huntComplete =
    session?.user?.id &&
    (await db.query.guesses.findFirst({
      where: and(
        eq(guesses.teamId, session.user.id),
        eq(guesses.puzzleId, "gate-lock"),
        eq(guesses.isCorrect, true),
      ),
    }));

  return (
    <div className="bg-top-left flex h-[100vh] w-[100vw] items-center justify-center bg-[url('/home/maze_background_title.png')] bg-auto bg-no-repeat">
      <div className="absolute inset-0 h-screen w-full">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="h-full w-full"
          particleColor="#FFFFFF"
        />
      </div>

      <div className="relative flex h-2/3 flex-col items-center justify-start pt-3">
        <div className="group relative">
          <div className="absolute -inset-2"></div>
          <Image
            // Need this to be centered
            src="/home/maze_hunt.png"
            alt="Maze Hunt"
            width={500}
            height={500}
            className="pointer-events-none relative object-top"
            priority={true}
          />
        </div>
      </div>
      <div className="flex flex-col items-center justify-center">
        {new Date() > HUNT_END_TIME ? (
          <div className="flex flex-col items-center text-white">
            <p>The hunt has ended.</p>
          </div>
        ) : (
          <div className="absolute inset-x-1 bottom-0 flex h-1/3 flex-col items-center text-white">
            {session?.user?.id ? (
              <p>Welcome {session.user.displayName}!</p>
            ) : (
              <p>
                New to the hunt?{" "}
                <Link href="/register" className="text-white hover:underline">
                  Register
                </Link>
              </p>
            )}
            <Countdown targetDate={HUNT_START_TIME} />
          </div>
        )}
      </div>
      <div
        className="absolute flex flex-col items-center justify-center"
        style={{ bottom: "-45px" }}
      >
        <div className="group relative">
          <div className="duration-400 absolute -inset-2 animate-pulse rounded-lg bg-gradient-to-r from-transparent via-white to-transparent opacity-95 blur-xl transition group-hover:opacity-100"></div>
          <Image
            // Need this to be centered
            src="/home/mazecut.png"
            alt="Maze Hunt"
            width={500}
            height={500}
            className="pointer-events-none relative object-bottom"
            priority={true}
          />
          {huntComplete && (
            <Image
              width={1000}
              height={500}
              src="/victory/sign_for_end.png"
              alt="Win sign"
              className=""
            />
          )}
        </div>
      </div>
    </div>
  );
}
