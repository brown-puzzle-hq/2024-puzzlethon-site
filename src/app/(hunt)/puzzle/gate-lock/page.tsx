import { auth } from "~/server/auth/auth";
import { puzzleId, copyText } from "./data";
import { redirect } from "next/navigation";
import { canViewPuzzle } from "~/hunt.config";
import { db } from "~/server/db";
import { and, eq, inArray } from "drizzle-orm";
import { guesses } from "~/server/db/schema";
import CopyButton from "../components/CopyButton";
import GateLockEscape from "./GateLockEscape";

export default async function Page() {
  // Get user
  const session = await auth()!;
  if (!session?.user?.id || !(await canViewPuzzle(puzzleId))) {
    redirect("/404");
  }

  // Get solved metas
  const metas = ["public-eye-exam", "alice", "maize-maze"];
  const metasSolved = await db.query.guesses.findMany({
    columns: { puzzleId: true },
    where: and(eq(guesses.isCorrect, true), inArray(guesses.puzzleId, metas)),
  });

  if (metasSolved.length < metas.length) {
    return (
      <>
        <div className="mb-6 mt-4 text-center">
          <i>
            This is a metameta; it uses the answers of the three metas.
          </i>
        </div>
        <div>
          {metasSolved.length} of {metas.length} metas solved.
        </div>
      </>
    );
  }

  // Check if puzzle is solved
  const isSolved = await db.query.guesses.findFirst({
    columns: { puzzleId: true },
    where: eq(guesses.isCorrect, true),
  });

  return (
    <>
      <div className="mb-6 mt-4 text-center">
        <i>
          This is a metameta; it uses the answers of the three metas.
        </i>
      </div>
      <div className="mb-6 mt-4 text-center">
        This maze took [2][4] hours to construct. How will you get out?
        {copyText && <CopyButton copyText={copyText}></CopyButton>}
      </div>
      <div>
        Public Eye Exam 
        Maize Maze
        Alice in Poker Hand
      </div>
      {!isSolved && <GateLockEscape />}
    </>
  );
}
