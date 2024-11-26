import Image from "next/image";
import Vamp1 from "./images/1.jpg";
import Vamp2 from "./images/2.jpg";
import Vamp3 from "./images/3.jpg";
import Vamp4 from "./images/4.png";
import Vamp5 from "./images/5.jpg";
import Vamp6 from "./images/6.jpg";
import Vamp7 from "./images/7.png";
import Vamp8 from "./images/8.jpg";
import Vamp9 from "./images/9.png";
import Vamp10 from "./images/10.png";
import Vamp11 from "./images/11.png";
import Vamp12 from "./images/12.png";
import Grid1 from "./images/1-grid.png";
import Grid2 from "./images/2-grid.png";
import Grid3 from "./images/3-grid.png";
import Grid4 from "./images/4-grid.png";
import Grid5 from "./images/5-grid.png";
import Grid6 from "./images/6-grid.png";
import Grid7 from "./images/7-grid.png";
import Grid8 from "./images/8-grid.png";
import Grid9 from "./images/9-grid.png";
import Grid10 from "./images/10-grid.png";
import Grid11 from "./images/11-grid.png";
import Grid12 from "./images/12-grid.png";

import type { JSX } from "react";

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
      <div className="mb-6 max-w-3xl text-center">
        <i>
          Help us decipher whether stereotypes about these famous bloodsuckers
          are fact or myth.
        </i>
      </div>

      <div className="mx-auto mb-6 grid max-w-3xl grid-cols-2 gap-10">
        <Image src={Vamp1} height={124} className={"mx-auto"} />
        <Image src={Grid1} height={124} className={"mx-auto"} />

        <Image src={Vamp2} height={124} className={"mx-auto"} />
        <Image src={Grid2} height={124} className={"mx-auto"} />

        <Image src={Vamp3} height={124} className={"mx-auto"} />
        <Image src={Grid3} height={124} className={"mx-auto"} />

        <Image src={Vamp4} height={124} className={"mx-auto"} />
        <Image src={Grid4} height={124} className={"mx-auto"} />

        <Image src={Vamp5} height={124} className={"mx-auto"} />
        <Image src={Grid5} height={124} className={"mx-auto"} />

        <Image src={Vamp6} height={124} className={"mx-auto"} />
        <Image src={Grid6} height={124} className={"mx-auto"} />

        <Image src={Vamp7} height={124} className={"mx-auto"} />
        <Image src={Grid7} height={124} className={"mx-auto"} />

        <Image src={Vamp8} height={124} className={"mx-auto"} />
        <Image src={Grid8} height={124} className={"mx-auto"} />

        <Image src={Vamp9} height={124} className={"mx-auto"} />
        <Image src={Grid9} height={124} className={"mx-auto"} />

        <Image src={Vamp10} height={124} className={"mx-auto"} />
        <Image src={Grid10} height={124} className={"mx-auto"} />

        <Image src={Vamp11} height={124} className={"mx-auto"} />
        <Image src={Grid11} height={124} className={"mx-auto"} />

        <Image src={Vamp12} height={124} className={"mx-auto"} />
        <Image src={Grid12} height={124} className={"mx-auto"} />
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
      <a href="https://docs.google.com/document/d/1cKJTP4tHe4GJRd8J5hbOb2xTRzTRSrszjdGrkWdusJ4/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = null;
