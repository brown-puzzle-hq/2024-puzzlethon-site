import Image from 'next/image'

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
      <div className="text-center mb-6">(41)</div>
      <img className="max-w-4xl mx-auto mb-6" src="/whoami.png" />
    </div>
  );
}

/**
 * The `SolutionBody` renders in the solution page.
 * If there are no solutions available, return null.
 */
export function SolutionBody(): JSX.Element | null {
  return null;
  // return <div className="text-center">This is an example solution.</div>;
}

export const copyText = `And we're off to the races! These were years where all three were won by one. 
But who won, and what number were they to take the crowns?

1919
1935
1941
1946
1977
2015`;
