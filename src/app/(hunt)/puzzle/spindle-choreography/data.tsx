/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "spindle-choreography";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="text-center mb-6">
        <i>Please note that this puzzle is much, much harder than the rest of the hunt. Why? Why not!</i>
      </div>

      <div className="text-center mb-6">
        <i>The above sentences (and this sentence) are merely warnings, and not part of the puzzle.</i>
      </div>

      <div className="text-center mb-6">
        <u><a href="https://drive.google.com/file/d/1Z_DAfpSp1MxlKkCpQrcxUex9U4-_QIYK/view?usp=sharing">Link to the puzzle</a></u>.
      </div>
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

export const copyText = `This is the text copied for the puzzle.
Write\tto create a tab.
Put text on a new line to paste onto a new spreadsheet line.`;
