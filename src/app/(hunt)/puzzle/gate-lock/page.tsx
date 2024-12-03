import { auth } from "~/server/auth/auth";
import { puzzleId, copyText } from "./data";
import { redirect } from "next/navigation";
import { canViewPuzzle } from "~/hunt.config";
import { db } from "~/server/db";
import { and, eq, inArray } from "drizzle-orm";
import { guesses } from "~/server/db/schema";
import CopyButton from "../components/CopyButton";
import GateLockEscape from "./GateLockEscape";
import { PuzzleBody } from "./data";
import Image from "next/image";
import Link from "next/link";

export default async function Page() {
  if (!(await canViewPuzzle(puzzleId))) {
    redirect("/404");
  }

  const session = await auth()!;
  if (!session?.user?.id) {
    return (
      <p>
        This puzzle tests some of the website's technical capabilities. You must
        be{" "}
        <Link href="/login" className="text-perwinkle hover:underline">
          logged in
        </Link>{" "}
        to solve this puzzle.
      </p>
    );
  }

  const metas = ["public-eye-exam", "alice", "maize-maze"];
  const metasSolved = await db.query.guesses.findMany({
    columns: { puzzleId: true },
    where: and(
      eq(guesses.isCorrect, true),
      eq(guesses.teamId, session.user.id),
      inArray(guesses.puzzleId, metas),
    ),
  });

  if (metasSolved.length < metas.length) {
    return (
      <>
        <div className="mb-6 mt-4 text-center">
          <i>This is a metameta; it uses the answers of the three metas.</i>
        </div>
        <div>
          {metasSolved.length} of {metas.length} metas solved.
        </div>
      </>
    );
  }

  // Check if puzzle is solved
  const isSolved = !!(await db.query.guesses.findFirst({
    where: and(
      eq(guesses.teamId, session.user.id),
      eq(guesses.puzzleId, puzzleId),
      guesses.isCorrect,
    ),
  }));

  return (
    <>
      <div className="flex w-2/3 min-w-36 justify-center space-x-2">
        <div className="mt-4">{PuzzleBody()}</div>
        {copyText && <CopyButton copyText={copyText}></CopyButton>}
      </div>
      {isSolved ? (
        <Image
          width={800}
          height={400}
          src="/victory/WinningScreen.png"
          alt="Winning screen"
          className="my-auto"
        />
      ) : (
        <GateLockEscape />
      )}
    </>
  );
}
