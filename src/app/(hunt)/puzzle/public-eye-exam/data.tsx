/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "public-eye-exam";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */

export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mb-6 text-center">
        <i>This is a metapuzzle. It uses answers from 5 of the feeders.</i>
      </div>

      <div className="mx-auto mb-6 max-w-4xl">
        You've come upon a very unconventional ophthalmologist. She makes you take 
        this eye exam five times in a row, scoring you by sums of letter values. 
        But right now your eyes are darting around...																																											
      </div>

      <div className="mx-auto mb-6 max-w-4xl">What do you need to exhibit to pass the eye exam?</div>

      <div className="mx-auto mb-6 max-w-4xl text-center"><span className="border-2 border-black">_ _</span> _ _ <span className="border-2 border-black">_ _ _ _ _</span> _ _ <span className="border-2 border-black">_ _ _ _</span></div>

      <div className="mx-auto mb-6 max-w-4xl text-center">
        _ _ <span className="border-2 border-black">_ _</span> _ _ <span className="border-2 border-black">_ _</span> _ _ _ _ _ _ _ _ _ _ _ _ _ <span className="border-2 border-black">_ _ _ _</span> _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _
      </div>

      <div className="mx-auto mb-6 max-w-4xl text-center"><span className="border-2 border-black">_</span> <span className="border-2 border-black">_ _</span> _ _ <span className="border-2 border-black">_</span></div>

      <div className="mx-auto mb-6 max-w-4xl text-center"><span className="border-2 border-black">_</span> _ _ <span className="border-2 border-black">_</span> _ _ <span className="border-2 border-black">_ _</span></div>

      <div className="mx-auto mb-6 max-w-4xl text-center"><span className="border-2 border-black">_</span> <span className="border-2 border-black">_ _</span> <span className="border-2 border-black">_ _ _ _ _</span> _</div>

      <img className="max-h-96 mx-auto mb-6" src="/publiceyeexam.png" />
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

export const copyText = `You've come upon a very unconventional ophthalmologist. She makes you take this eye exam five times in a row, scoring you by sums of letter values; but your eyes are darting around... what do you need to exhibit to pass the eye exam?

(_ _) _ _ (_ _ _ _ _) _ _ (_ _ _ _)

_ _ (_ _) _ _ (_ _) _ _ _ _ _ _ _ _ _ _ _ _ _ (_ _ _ _) _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _

(_) (_ _) _ _ (_)

(_) _ _ (_) _ _ (_ _)

(_) (_ _) (_ _ _ _ _) _

See puzzle page for full image.`;
