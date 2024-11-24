import Link from "next/link";
import { canViewSolution } from "~/hunt.config";

export default async function DefaultHeader({
  puzzleName,
  puzzleId,
  hasSolution,
}: {
  puzzleName: string;
  puzzleId: string;
  hasSolution: boolean;
}) {
  return (
    <div className="mb-4 w-2/3 min-w-36 flex-col items-center text-center">
      <h1 className="text-white">{puzzleName}</h1>
      <div className="space-x-2 text-sm">
        <Link
          href={`/puzzle/${puzzleId}`}
          className="text-perwinkle hover:underline"
        >
          Puzzle
        </Link>
        <span className="text-gray-500">|</span>
        <Link
          href={`/puzzle/${puzzleId}/hint`}
          className="text-perwinkle hover:underline"
        >
          Hint
        </Link>
        {hasSolution && (await canViewSolution(puzzleId)) && (
          <>
            <span className="text-gray-500">|</span>
            <Link
              href={`/puzzle/${puzzleId}/solution`}
              className="text-perwinkle hover:underline"
            >
              Solution
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
