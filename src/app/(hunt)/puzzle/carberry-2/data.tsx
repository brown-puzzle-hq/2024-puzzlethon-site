import fs from "fs";
import path from "path";
import CarberryCanvas from "../components/CarberryCanvas";
import Image from "next/image";
import HELENOFTROY from "./solution/HELENOFTROY.png";

import type { JSX } from "react";

/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "carberry-2";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  const imagesDirectory = path.join(process.cwd(), `public/puzzle/${puzzleId}`);

  // Read the directory and filter image files
  const images = fs
    .readdirSync(imagesDirectory)
    .filter((file) => /\.(png|jpe?g|gif|webp|svg)$/i.test(file));
  return (
    <div className="mb-6 text-center">
      <i>
        You come across another cracked pot. What is the full name of the person
        in the middle?
      </i>
      <div className="mt-10 flex">
        <CarberryCanvas images={images} url={`/puzzle/${puzzleId}/`} />
      </div>
    </div>
  );
}

/**
 * The `SolutionBody` renders in the solution page.
 * If there are no solutions available, return null.
 */
export function SolutionBody(): JSX.Element | null {
  return (
    <div className="mb-6">
      <p>This is what the image unscrambles to:</p>
      <div className="flex justify-center py-4">
        <Image width={500} height={500} src={HELENOFTROY} alt="Hector" />
      </div>
      <p>
        A reverse image search yields a Harvard site saying that the person in
        the middle is HELEN OF TROY.
      </p>
    </div>
  );
}

export const copyText = null;
