import { auth } from "~/server/auth/auth";
import DefaultPuzzlePage from "../components/DefaultPuzzlePage";
import { copyText, PuzzleBody } from "./data";
import { puzzleId } from "./data";
import { redirect } from "next/navigation";

export default async function Page() {
  return (
    <DefaultPuzzlePage
      puzzleId={puzzleId}
      puzzleBody={PuzzleBody()}
      copyText={copyText}
    />
  );
}
