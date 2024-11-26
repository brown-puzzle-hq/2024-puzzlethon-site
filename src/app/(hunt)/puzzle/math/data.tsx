import type { JSX } from "react";
/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "math";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="text-center">兔+龍=猴</div>
      <div className="text-center">豬-蛇=蛇</div>
      <div className="text-center">牛x虎+鼠=?</div>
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
      <a href="https://docs.google.com/document/d/1ELrYrxbqNhVDKHmBRAq9_SzrvnjScnESOY6VVe1px-w/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = `兔+龍=猴
豬-蛇=蛇
牛x虎+鼠=?`;
