import { auth } from "@/auth";
import Link from "next/link";
import Image from "next/image";
import { SparklesCore } from "~/components/ui/sparkles";
import Countdown from "./Countdown";
import { HUNT_END_TIME, HUNT_START_TIME } from "~/hunt.config";
import { db } from "~/server/db";
import { guesses } from "~/server/db/schema";
import { and, eq } from "drizzle-orm";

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
    <>
      <div className="relative flex w-full flex-col items-center justify-between overflow-hidden bg-[url('/home/maze_background_title.png')] bg-cover bg-center bg-no-repeat">
        {new Date() > HUNT_START_TIME && new Date() < HUNT_END_TIME && (
          <div className="flex flex-col p-2 text-center">
            <p>
              The hunt ends in <Countdown targetDate={HUNT_END_TIME} />.
            </p>
            <p>
              The leaderboard will freeze, but teams may still register and
              complete puzzles.
            </p>
            <p>Stay tuned for the wrap-up!</p>
          </div>
        )}

        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="pointer-events-none absolute inset-0"
          particleColor="#FFFFFF"
        />
        <div className="z-10 flex flex-col items-center justify-start pt-8">
          <div className="group relative">
            <div className="absolute -inset-2"></div>
            <Image
              src="/home/maze_hunt.png"
              alt="Maze Hunt"
              width={500}
              height={500}
              className="pointer-events-none object-contain"
              priority={true}
            />
          </div>
        </div>
        <div className="z-10 flex flex-col items-center justify-center p-4 text-white">
          <div className="flex flex-col items-center">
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
          </div>
          {new Date() < HUNT_START_TIME && (
            <div className="flex flex-col items-center">
              <p>
                The hunt starts in <Countdown targetDate={HUNT_START_TIME} />.
              </p>
            </div>
          )}
          {new Date() > HUNT_END_TIME && (
            <div className="flex flex-col items-center">
              <p>The hunt has ended.</p>
            </div>
          )}
        </div>
        <div className="z-10 mb-[-2px] flex flex-col items-center justify-end">
          <div className="group relative">
            <div className="duration-400 absolute -inset-2 animate-pulse rounded-lg bg-gradient-to-r from-transparent via-white to-transparent opacity-95 blur-xl transition group-hover:opacity-100"></div>
            <Image
              src="/home/mazecut.png"
              alt="Maze Hunt"
              width={500}
              height={500}
              className="pointer-events-none object-contain"
              priority={true}
            />
            {huntComplete && (
              <Image
                width={1000}
                height={500}
                src="/victory/sign_for_end.png"
                alt="Win sign"
                className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-full transform"
              />
            )}
          </div>
        </div>
      </div>
    </>
  );
}
