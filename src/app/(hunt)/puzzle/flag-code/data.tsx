import Image from 'next/image'
import Dog from "./images/dog.jpg";
import L from "./images/L.png";
import R from "./images/R.png";

/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "flag-code";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mx-auto mb-6 max-w-3xl">
      <Image
          src={Dog}
          alt={`A dog wearing a wig, wagging its tail.`}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl flex space-x-4">
      <Image
          height={124}
          src={L}
          alt={`Left`}
        />
        <Image
          height={124}
          src={L}
          alt={`Left`}
        />
        <Image
          height={124}
          src={R}
          alt={`Right`}
        />
        <Image
          height={124}
          src={L}
          alt={`Left`}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl flex items-stretch space-x-4">
      <Image
          height={124}
          src={L}
          alt={`Left`}
        />
        <Image
          height={124}
          src={L}
          alt={`Left`}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl flex items-stretch space-x-4">
      <Image
          height={124}
          src={L}
          alt={`Left`}
        />
        <Image
          height={124}
          src={R}
          alt={`Right`}
        />
        <Image
          height={124}
          src={R}
          alt={`Right`}
        />
        <Image
          height={124}
          src={R}
          alt={`Right`}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl flex items-stretch space-x-4">
      <Image
          height={124}
          src={L}
          alt={`Left`}
        />
        <Image
          height={124}
          src={R}
          alt={`Right`}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl flex items-stretch space-x-4">
      <Image
          height={124}
          src={R}
          alt={`Right`}
        />
      <Image
          height={124}
          src={L}
          alt={`Left`}
        />
        <Image
          height={124}
          src={L}
          alt={`Left`}
        />
      </div>
    </div>
  );
}

/**
 * The `SolutionBody` renders in the solution page.
 * If there are no solutions available, return null.
 */
export function SolutionBody(): JSX.Element | null {
  return <div className="text-center"><a href="https://docs.google.com/document/d/1HGkYb8WZzRTYW54FLgw1K9S3sTh-1rU6oNkjSsiSw4Q/edit?usp=sharing">Solution.</a></div>;
}

