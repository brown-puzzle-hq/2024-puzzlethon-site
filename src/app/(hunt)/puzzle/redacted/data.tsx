import Image from "next/image";
import Img1 from "./images/redacted1.png";
import Img2 from "./images/redacted2.png";
import Img3 from "./images/redacted3.png";

import type { JSX } from "react";

/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "redacted";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mx-auto mb-6 max-w-3xl">
        <Image
          src={Img1}
          alt={`An image of a webpage, with text redacted out.`}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl">
        <Image
          src={Img2}
          alt={`An image of a webpage, with text redacted out.`}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl">
        <Image
          src={Img3}
          alt={`An image of a webpage, with text redacted out.`}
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
      <a href="https://docs.google.com/document/d/1Q8dVyOfJ6gK4xhd0InEnMzxV6bLKeoadj059452_0Sc/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = null;
