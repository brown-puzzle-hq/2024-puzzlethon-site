import { auth } from "@/auth";
import Link from "next/link";
import Image from "next/image";
import { SparklesCore } from "~/components/ui/sparkles";
import Countdown from "./Countdown";
import { HUNT_END_TIME, HUNT_START_TIME } from "~/hunt.config";
export const dynamic = "force-dynamic";

export default async function Home() {
  const session = await auth();
  

  return (
    <div style={{
      backgroundImage: "url('/home/maze background title.png')",
      backgroundSize: "auto",
      backgroundPosition: "top-left",
      backgroundRepeat: "no-repeat",
      height: "100vh",
      width: "100vw",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    }}>
      
      <div className="w-full absolute inset-0 h-screen">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={100}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>

      <div className="flex flex-col justify-start items-center relative h-2/3 pt-3">
        <div className="relative group">
          <div className="absolute -inset-2"></div>
              <Image
                // Need this to be centered
                src="/home/maze_hunt.png"
                alt="Maze Hunt"
                width={400}
                height={400}
                className="relative pointer-events-none object-top"
                priority={true}
              />
        </div>
      </div>
      <div>
        <div className="flex flex-col items-center justify-center">
          {new Date() > HUNT_END_TIME ? (
            <div className="flex flex-col items-center text-white">
              <p>The hunt has ended.</p>
            </div>
          ) : (
            <div className="flex flex-col items-center absolute inset-x-1 h-1/3 bottom-0 text-white">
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
      <div className="flex flex-col justify-center items-center absolute" style={{ bottom: '-45px' }}>
        <div className="relative group">
          <div className="absolute -inset-2 bg-gradient-to-r from-transparent via-white to-transparent rounded-lg blur-xl opacity-95 animate-pulse
          group-hover:opacity-100 transition duration-400"></div>
              <Image
                // Need this to be centered
                src="/home/mazecut.png"
                alt="Maze Hunt"
                width={250}
                height={250}
                className="relative pointer-events-none object-bottom"
                priority={true}
              />
        </div>
      </div>
    </div>
  );
}

