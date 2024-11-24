/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "gate-lock";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export const puzzleBody = (
  <div>
    <div className="mb-6 text-center">
      <i>
        This is a metameta; it uses the answers of Public Eye Exam, Maize Maze,
        and Alice in Poker Hand.
      </i>
    </div>
    <div className="text-center">
      This maze took [2][4] hours to construct. How will you get out?
    </div>
  </div>
);

/**
 * The `SolutionBody` renders in the solution page.
 * If there are no solutions available, return null.
 */
export function SolutionBody(): JSX.Element | null {
  return (
    <div className="text-center">
      By indexing into the second and fourth letters of each meta answer, we get
      ESC KEY. Hitting the escape key completes the hunt.
    </div>
  );
}

export const copyText = `This is a metameta; it uses the answers of Public Eye Exam, Maize Maze, and Alice in Poker Hand.

This maze took [2][4] hours to construct. How will you get out?`;
