import { auth } from "~/server/auth/auth";
import DefaultPuzzlePage from "../components/DefaultPuzzlePage";
import { copyText, RemotePuzzleBody, InPersonPuzzleBody } from "./data";
import { puzzleId } from "./data";
import { canViewPuzzle } from "~/hunt.config";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function Page() {
  if (!(await canViewPuzzle(puzzleId))) {
    redirect("/404");
  }

  const session = await auth();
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

  const interactionMode = session.user.interactionMode;
  if (interactionMode === "remote") {
    return (
      <DefaultPuzzlePage
        puzzleId={puzzleId}
        puzzleBody={RemotePuzzleBody()}
        copyText={copyText}
      />
    );
  } else if (interactionMode === "in-person") {
    return (
      <DefaultPuzzlePage
        puzzleId={puzzleId}
        puzzleBody={InPersonPuzzleBody()}
        copyText={copyText}
      />
    );
  } else {
    return (
      <p>
        You may need to log out, then log back in again for this puzzle to
        display correctly.
      </p>
    );
  }
}
