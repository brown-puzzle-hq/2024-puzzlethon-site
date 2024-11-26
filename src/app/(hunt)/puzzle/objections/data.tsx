import type { JSX } from "react";
/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "objections";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mx-auto mb-6 max-w-3xl">
        At the court of the queen of hearts, many a defendant gives a
        spluttering response when the queen delivers her verdict.
      </div>
      <div className="mb-6 text-center">
        <u>Court Transcript</u>
      </div>
      <div className="mx-auto max-w-3xl">
        Prosecution: "Your Honor, I would like to cross-examine the witness.”
      </div>
      <div className="mx-auto max-w-3xl">The Queen: “Very well.”</div>
      <div className="mx-auto max-w-3xl">
        Prosecution: “On the date in question, were you present in her Honor's
        royal garden at all?”
      </div>
      <div className="mx-auto max-w-3xl">Alice: “Yes.”</div>
      <div className="mx-auto max-w-3xl">
        Prosecution: “Did you see these three playing card gardeners earlier?”
      </div>
      <div className="mx-auto max-w-3xl">
        Defense: “Objection, your Honor. _ _{" "}
        <span className="border-2 border-white">_</span> _ _ _ _ _ _.”
      </div>
      <div className="mx-auto max-w-3xl">The Queen: “Sustained.”</div>
      <div className="mx-auto max-w-3xl">
        Prosecution: “How do you grow a white rose bush?"{" "}
      </div>
      <div className="mx-auto max-w-3xl">
        Defense: Objection, your Honor. _ _{" "}
        <span className="border-2 border-white">_</span> _ _ _ _ _ _ _.
      </div>
      <div className="mx-auto max-w-3xl">The Queen: “Sustained.”</div>
      <div className="mx-auto max-w-3xl">
        Prosecution: “Did you see the playing card gardeners while you were
        present in the garden?”
      </div>
      <div className="mx-auto max-w-3xl">Alice: “Yes.”</div>
      <div className="mx-auto max-w-3xl">
        Prosecution: “How could you justify seeing the gardeners causing damage
        to the roses, and not do anything to stop them?”
      </div>
      <div className="mx-auto max-w-3xl">
        Defense: "Objection, your Honor. _ _ _ _ _ _ _ _ _{" "}
        <span className="border-2 border-white">_</span> _ _ _."
      </div>
      <div className="mx-auto max-w-3xl">
        The Queen: Enough objections! Off with your head, and with the
        gardeners' heads too!{" "}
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
      <a href="https://docs.google.com/document/d/1T-gxZxExknqW1RzoMY3eJxPQQqAMCQ4TxofLMqzoPmY/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = `At the court of the queen of hearts, many a defendant gives a spluttering response when the queen delivers her verdict. 

Court transcript:

Prosecution: "Your Honor, I would like to cross-examine the witness.”
The Queen: “Very well.” 
Prosecution: “On the date in question, were you present in her Honor's royal garden at all?”
Alice: “Yes.”
Prosecution: “Did you see these three playing card gardeners earlier?”
Defense: “Objection, your Honor.  _ _ (_) _ _ _ _ _ _.”
The Queen: “Sustained.”
Prosecution: “How do you grow a white rose bush?" 
Defense: Objection, your Honor. _ _ (_) _ _ _ _ _ _ _.
The Queen: “Sustained.”
Prosecution: “Did you see the playing card gardeners while you were present in the garden?”
Alice: “Yes.”
Prosecution: “How could you justify seeing the gardeners causing damage to the roses, and not do anything to stop them?”
Defense: Objection your Honor. _ _ _ _ _ _ _ _ _ (_) _ _ _. 
The Queen: Enough objections! Off with your head, and with the gardeners' heads too!`;
