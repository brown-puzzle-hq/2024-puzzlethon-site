import type { JSX } from "react";
/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "triple-threat";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mx-auto mb-6 max-w-4xl">
        And we're off to the races! These were years where all three were won by
        one. But who won, and what number were they to take the crowns?
      </div>
      <div className="text-center">1919</div>
      <div className="text-center">1935</div>
      <div className="text-center">1941</div>
      <div className="text-center">1946</div>
      <div className="text-center">1977</div>
      <div className="text-center">2015</div>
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
      <a href="https://docs.google.com/document/d/1bhLms00H8FoqSA0XyxSOjWvNd0sMnEw5GqJDC3DJjFY/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = `And we're off to the races! These were years where all three were won by one. 
But who won, and what number were they to take the crowns?

1919
1935
1941
1946
1977
2015`;
