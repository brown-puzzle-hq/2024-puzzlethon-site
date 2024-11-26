import type { JSX } from "react";
/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "prefix";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mx-auto max-w-4xl">
        <ul className="mb-6">
          <li>Python file extension (2)</li>
          <li>Chinese dynasty, 1368-1644 (4)</li>
          <li>“I've got this in the ___” (3)</li>
          <li>Flesh and blood (3)</li>
        </ul>
        <ul className="mb-6">
          <li>Not neurodivergent (2)</li>
          <li>Mathematical object encoding symmetry (5)</li>
          <li>Hush-hush agreement (3)</li>
          <li>Been around for a while (3)</li>
        </ul>
        <ul className="mb-6">
          <li>Hamilton creator ___-Manuel-Miranda (3)</li>
          <li>Consumed (3)</li>
          <li>Pleasant (4)</li>
          <li>Emeritus (abbr.) (3)</li>
        </ul>
        <ul className="mb-6">
          <li>What you're solving right now (1 6)</li>
          <li>Where you'll go for speedy medical care (2)</li>
          <li>Comes before mafia boss Capone (2)</li>
          <li>Most common letter (1)</li>
        </ul>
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
      <a href="https://docs.google.com/document/d/1Kkz50pfOw-gezE-y0LXWNtyv54RGI9444GvujPBZ20s/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = `Python file extension (2)
Chinese dynasty, 1368-1644 (4)
“I've got this in the ___” (3)
Flesh and blood (3)

Not neurodivergent (2)
Mathematical object encoding symmetry (5)
Hush-hush agreement (3)
Been around for a while (3)

Hamilton creator ___-Manuel-Miranda (3)
Consumed (3)
Pleasant (4)
Emeritus (abbr.) (3)

What you're solving right now (1 6)
Where you'll go for speedy medical care (2)
Comes before mafia boss Capone (2)
Most common letter (1)`;
