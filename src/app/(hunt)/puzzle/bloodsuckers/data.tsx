/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "bloodsuckers";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="text-center">
        <i>
          Instead of being nicely post-prodded, this puzzle is a{" "}
          <a href="https://docs.google.com/spreadsheets/d/1LpaVMJyvaantgNe977t4qxOKdXMhxWwcMdNh_ugfVF4/edit?usp=sharing">
            <u>Google sheet</u>.
          </a>
        </i>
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
      <a href="https://docs.google.com/document/d/1ELrYrxbqNhVDKHmBRAq9_SzrvnjScnESOY6VVe1px-w/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = null;
