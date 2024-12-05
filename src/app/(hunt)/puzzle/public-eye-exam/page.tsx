import { auth } from "~/server/auth/auth";
import DefaultPuzzlePage from "../components/DefaultPuzzlePage";
import PostHuntDialog from "../components/PostHuntDialog";
import { copyText, PuzzleBody } from "./data";
import { puzzleId } from "./data";

export default async function Page() {
  const session = await auth();

  return (
    <>
      <div className="w-2/3 min-w-36">
        {!session?.user?.id && (
          <div className="w-full">
            <PostHuntDialog />
          </div>
        )}
      </div>
      <DefaultPuzzlePage
        puzzleId={puzzleId}
        puzzleBody={PuzzleBody()}
        copyText={copyText}
      />
    </>
  );
}
