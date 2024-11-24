import Image from 'next/image'
import Img1 from "./images/1.jpg";
import Img2 from "./images/2.jpg";
import Img3 from "./images/3.jpg";
import Img4 from "./images/4.jpg";
import Img5 from "./images/5.jpg";
import Img6 from "./images/6.jpg";
import Img7 from "./images/7.jpg";
import Img8 from "./images/8.png";
import Img9 from "./images/9.jpg";


/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "incomplete-instrumentation";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mx-auto mb-6 max-w-4xl">You are writing a musical, but you got your scores mixed up! 
        There seems to be a big part missing- in the end, you can only keep the first four notes. 
        Can you sort through these parts and figure out what?</div>
      <div className="text-center mb-6"><u>Instruments</u></div>
      <div className="mx-auto mb-6 max-w-3xl">
      <Image
          src={Img1}
          alt={``}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl">
      <Image
          src={Img2}
          alt={``}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl">
      <Image
          src={Img3}
          alt={``}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl">
      <Image
          src={Img4}
          alt={``}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl">
      <Image
          src={Img5}
          alt={``}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl">
      <Image
          src={Img6}
          alt={``}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl">
      <Image
          src={Img7}
          alt={``}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl">
      <Image
          src={Img8}
          alt={``}
        />
      </div>
      <div className="mx-auto mb-6 max-w-3xl">
      <Image
          src={Img9}
          alt={``}
        />
      </div>
      <div className="text-center mb-6"><u>Parts</u></div>
      <div>
        <ul>
          <li>47th President of the United States (1)</li>
          <li>Damage (2)</li>
          <li>First word of a George Bernard Shaw title (3)</li>
          <li>Honda Vehicle (2)</li>
          <li>Keeps yapping (5)</li>
          <li>“Look over _____!” (3)</li>
          <li>Not stand (1)</li>
          <li>Outlaw (2)</li>
          <li>Vessel for taking a bath (1)</li>
        </ul>
      </div>
    </div>
  );
}

/**
 * The `SolutionBody` renders in the solution page.
 * If there are no solutions available, return null.
 */
export function SolutionBody(): JSX.Element | null {
  return <div className="text-center"><a href="https://docs.google.com/document/d/1xFsvHLS18i1ltAuzpXRVwNXXp6OOBEDtRhuVf39QZ2I/edit?usp=sharing">Solution.</a></div>;
}

export const copyText = null;