import { auth } from "~/server/auth/auth";
import DefaultPuzzlePage from "../components/DefaultPuzzlePage";
import { copyText, RemotePuzzleBody, InPersonPuzzleBody } from "./data";
import { puzzleId } from "./data";
import { canViewPuzzle } from "~/hunt.config";
import { redirect } from "next/navigation";
import PostHuntDialog from "../components/PostHuntDialog";

export default async function Page() {
  if (!(await canViewPuzzle(puzzleId))) {
    redirect("/404");
  }

  const session = await auth();
  if (!session?.user?.id) {
    return (
      <>
        <div className="w-2/3 min-w-36">
          <PostHuntDialog />
        </div>
        {RemotePuzzleBody()}
        {InPersonPuzzleBody()}
      </>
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
