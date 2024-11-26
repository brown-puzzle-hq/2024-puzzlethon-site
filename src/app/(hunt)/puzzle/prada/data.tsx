import Image from "next/image";
import Img1a from "./images/1a.jpg";
import Img1b from "./images/1b.webp";
import Img2a from "./images/2a.webp";
import Img2b from "./images/2b.png";
import Img3a from "./images/3a.jpg";
import Img3b from "./images/3b.jpg";
import Img4a from "./images/4a.jpg";

import type { JSX } from "react";

/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "prada";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function InPersonPuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mb-6 text-center">
        <i>This is the in-person-team half of the puzzle.</i>
      </div>
      <div className="mb-6 text-center">
        <i>
          If you're changing certain settings, you may need log out, then log
          back in again to see them update correctly.
        </i>
      </div>
      <div className="grid grid-cols-1">
        <div className="m-4 h-64 w-64">
          <Image src={Img1a} alt={`A cozy room.`} />
        </div>
        <div className="m-4 h-64 w-64">
          <Image
            src={Img2a}
            alt={`A black, circular logo with a white collar logo.`}
          />
        </div>
        <div className="m-4 h-64 w-64">
          <Image src={Img3a} alt={`A head of lettuce.`} />
        </div>
        <div className="m-4 h-64 w-64">
          <Image
            height={256}
            src={Img4a}
            alt={`A wooden item with a screw on the bottom.`}
          />
        </div>
      </div>
    </div>
  );
}

export function RemotePuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mb-6 text-center">
        <i>This is the remote-team half of the puzzle.</i>
      </div>
      <div className="mb-6 text-center">
        <i>
          If you're changing certain settings, you may need log out, then log
          back in again to see them update correctly.
        </i>
      </div>
      <div className="grid grid-cols-1">
        <div className="m-4 ml-auto w-64">
          <Image
            src={Img1b}
            alt={`A cave with an underground lake, and stalactites hanging from the ceiling.`}
          />
        </div>
        <div className="m-4 ml-auto h-64 w-64">
          <Image src={Img2b} alt={`A set of red scales.`} />
        </div>
        <div className="m-4 ml-auto h-64 w-64">
          <Image src={Img3b} alt={`Weeeeeeed.`} />
        </div>
        <div className="m-4 ml-auto h-32 w-64 text-center">?</div>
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
      <a href="https://docs.google.com/document/d/1nOfd2I4uQh6ON_OYw3cLePVcasbCn-KBbxJhQlS1CQU/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = `See puzzle page for images.`;
