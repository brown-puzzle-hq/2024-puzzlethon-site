import DefaultPuzzlePage from "../components/DefaultPuzzlePage";
import { copyText, PuzzleBody } from "./data";
import { puzzleId } from "./data";

export default async function Page() {
  return (
    <DefaultPuzzlePage
      puzzleId={puzzleId}
      puzzleBody={PuzzleBody()}
      copyText={copyText}
    />
  );
}

export const copyText = null;
