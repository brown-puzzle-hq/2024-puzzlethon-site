import Image from 'next/image'
import Img1 from "./images/1enum(5).jpg";
import Img2 from "./images/2enum(3).jpg";
import Img3 from "./images/3enum(7).jpg";
import Img4 from "./images/4enum(6).png";
import Img5 from "./images/5enum(6).png";
import Img6 from "./images/6enum(5).jpg";
import Img7 from "./images/7enum(5).jpg";
import Img8 from "./images/8enum(5).jpg";
import Img9 from "./images/9enum(3).jpg";
import Ex1 from "./images/example-1.jpg";
import Ex2 from "./images/example-2.jpg";
import Ex3 from "./images/example-3.jpg";

/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "shiritori";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="text-center mb-6"><i>Image alt texts contain enumerations for clued words.</i></div>
      <div className="text-center mb-6">Example (in order):</div>
      <div className="mx-auto mb-24 max-w-3xl grid grid-cols-3">
      <Image
          height={124}
          src={Ex1}
          alt={`(5)`}
        />
        <Image
          src={Ex2}
          height={124}
          alt={`(6)`}
        />
        <Image
          src={Ex3}
          height={124}
          alt={`(5)`}
        />
      </div>
      <div className="text-center mb-6">How does this game end?</div>
      <div className="mx-auto mb-6 max-w-3xl grid grid-cols-3">
      <Image
          src={Img1}
          height={124}
          alt={`(5)`}
        />
        <Image
          src={Img2}
          height={124}
          alt={`(3)`}
        />
        <Image
          src={Img3}
          height={124}
          alt={`(7)`}
        />
        <Image
          src={Img4}
          height={124}
          alt={`(6)`}
        />
        <Image
          src={Img5}
          height={124}
          alt={`(6)`}
        />
        <Image
          src={Img6}
          height={124}
          alt={`(5)`}
        />
        <Image
          src={Img7}
          height={124}
          alt={`(5)`}
        />
        <Image
          src={Img8}
          height={124}
          alt={`(5)`}
        />
        <Image
          src={Img9}
          height={124}
          alt={`(3)`}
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
  return <div className="text-center"><a href="https://docs.google.com/document/d/1ELrYrxbqNhVDKHmBRAq9_SzrvnjScnESOY6VVe1px-w/edit?usp=sharing">Solution.</a></div>;
}

export const copyText = null;