import Image from "next/image";
import WhoAmI from "./images/whoami.png";
import type { JSX } from "react";

/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "who-am-i";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mb-6 text-center">(41)</div>
      <div className="mx-auto mb-6 max-w-4xl">
        <Image
          src={WhoAmI}
          alt={`An image of a webpage, with many parts of the page redacted. Some redactions are in red.`}
        />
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
    <div className="text-center hover:underline">
      <a href="https://docs.google.com/document/d/1jS8dYR2o7BJDBjKJH9Q8KXwKyn1AS4d813ioBoStip0/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = null;
