import Image from "next/image";
import BouldIdea from "./images/bouldidea.png";

import type { JSX } from "react";

/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "bould-idea";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mx-auto mb-6 max-w-4xl">
        Maybe you can climb over the maze?
      </div>
      <div className="mx-auto mb-6 max-w-3xl">
        <Image
          src={BouldIdea}
          alt={`An image of a climbing wall, with a number of holds. The holds have, from top to bottom the numbers 4, 2, 3, 1, 5, and 2.`}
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
      <a href="https://docs.google.com/document/d/1xFsvHLS18i1ltAuzpXRVwNXXp6OOBEDtRhuVf39QZ2I/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = null;
