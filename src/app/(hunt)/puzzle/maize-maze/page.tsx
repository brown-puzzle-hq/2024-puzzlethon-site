import DefaultPuzzlePage from "../components/DefaultPuzzlePage";
import { PuzzleBody, puzzleId, copyText } from "./data";

export default async function Page() {
  return (
    <DefaultPuzzlePage
      puzzleId={puzzleId}
      puzzleBody={PuzzleBody()}
      copyText={copyText}
    />
  );
}
