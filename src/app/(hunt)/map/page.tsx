import Link from "next/link";
import "@pixi/events";
import Map from "./Map";
import { auth } from "~/server/auth/auth";
import { db } from "~/server/db";
import { unlocks } from "~/server/db/schema";
import { eq } from "drizzle-orm";
import {
  PuzzleSection,
  PuzzleBlock,
  numberToPuzzleBlock,
  numberToPuzzleSections,
  numberToPuzzleIcon,
  numberToPuzzlePieces,
} from "./types";
import {
  puzzlesToNumbers,
  INITIAL_PUZZLES,
  HUNT_END_TIME,
} from "~/hunt.config";
import PostHuntDialog from "../puzzle/components/PostHuntDialog";

export default async function Home() {
  const session = await auth();
  if (new Date() < HUNT_END_TIME && !session?.user?.id) {
    return (
      <div className="mx-auto my-auto">
        <div>
          <Link href="/login" className="text-perwinkle hover:underline">
            Login
          </Link>{" "}
          to see the map.
        </div>
      </div>
    );
  }

  // Get unlocked blocks
  var puzzleBlocks: PuzzleBlock[] = [];
  var puzzleSections: PuzzleSection[] = [];
  var puzzleIcons: PuzzleBlock[] = [];
  var puzzlePieces: PuzzleSection[] = [];
  var unlockedPuzzles: string[] = [];

  // If the user is not logged in (and it is passed HUNT_END_TIME), show all puzzles
  if (!session?.user?.id) {
    unlockedPuzzles = (
      await db.query.puzzles.findMany({
        columns: { id: true },
      })
    )?.map((puzzle) => puzzle.id);
  } else {
    unlockedPuzzles = [
      ...INITIAL_PUZZLES,
      ...(
        await db.query.unlocks.findMany({
          columns: { puzzleId: true },
          where: eq(unlocks.teamId, session.user.id),
        })
      )?.map((unlock) => unlock.puzzleId),
    ];
  }

  for (const puzzleId of unlockedPuzzles) {
    const puzzleNumber = puzzlesToNumbers[puzzleId]!;

    const puzzleBlock = numberToPuzzleBlock[puzzleNumber]!;
    puzzleBlocks.push({ ...puzzleBlock, puzzleId: puzzleId });

    const puzzleIcon = numberToPuzzleIcon[puzzleNumber]!;
    puzzleIcons.push({ ...puzzleIcon, puzzleId: puzzleId });

    const puzzlePiece = numberToPuzzlePieces[puzzleNumber]!;
    if (puzzlePieces) {
      puzzlePieces = puzzlePieces.concat(puzzlePiece);
    }

    const puzzleSection = numberToPuzzleSections[puzzleNumber];
    if (puzzleSection) {
      puzzleSections = puzzleSections.concat(puzzleSection);
    }
  }

  const uniquePuzzleSections = Array.from(new Set(puzzleSections));
  const uniquePuzzleBlocks = Array.from(new Set(puzzleBlocks));
  const uniquePuzzleIcons = Array.from(new Set(puzzleIcons));
  const uniquePuzzlePieces = Array.from(new Set(puzzlePieces));

  return (
    <div className="mx-auto mb-10 flex flex-col items-center">
      <h1 className="mb-6 text-center">Map!</h1>
      {!session?.user?.id && (
        <div className="w-2/3 min-w-36">
          <PostHuntDialog />
        </div>
      )}
      <Map
        puzzleIcons={uniquePuzzleIcons}
        puzzleSections={uniquePuzzleSections}
        puzzleBlocks={uniquePuzzleBlocks}
        puzzlePieces={uniquePuzzlePieces}
      />
    </div>
  );
}
