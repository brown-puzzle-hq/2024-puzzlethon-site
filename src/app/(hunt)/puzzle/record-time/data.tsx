import type { JSX } from "react";
/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "record-time";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mx-auto mb-6 max-w-4xl">
        Most shaving cream pies thrown into another person's face with the head
        facing backwards in 30 seconds
      </div>
      <div className="mx-auto mb-6 max-w-4xl">
        Most nails hammered using the back of the hands in 30 seconds
      </div>
      <div className="mx-auto mb-6 max-w-4xl">
        Fewest charge stops to cross New Zealand, in an electric car
      </div>
      <div className="mx-auto mb-6 max-w-4xl">
        Most rotating puzzle cubes solved one-handed underwater
      </div>
      <div className="mx-auto mb-6 max-w-4xl">
        Most hats thrown onto a hat stand in 30 seconds
      </div>
      <div className="mx-auto mb-6 max-w-4xl">
        Fewest eggs per year for a penguin
      </div>
      <div className="mx-auto mb-6 max-w-4xl">
        Fewest fights to become a four-belt undisputed world boxing champion
      </div>
      <div className="mx-auto mb-6 max-w-4xl">
        Most consecutive NFL games kicking at least two field goals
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
      <a href="https://docs.google.com/document/d/165_pXvBMaYTy__6QvD-kEQqWyHYtrpyeaF-eCZ-ZqDU/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = `Most shaving cream pies thrown into another person's face with the head facing backwards in 30 seconds

Most nails hammered using the back of the hands in 30 seconds

Fewest charge stops to cross New Zealand, in an electric car

Most rotating puzzle cubes solved one-handed underwater

Most hats thrown onto a hat stand in 30 seconds

Fewest eggs per year for a penguin

Fewest fights to become a four-belt undisputed world boxing champion

Most consecutive NFL games kicking at least two field goals`;
