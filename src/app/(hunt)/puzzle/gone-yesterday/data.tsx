import Image from "next/image";
import Flag1 from "./images/Flags 1.png";
import Flag2 from "./images/Flags 2.png";
import Flag3 from "./images/Flags 3.png";
import Flag4 from "./images/Flags 4.png";
import Flag5 from "./images/Flags 5.png";
import Flag6 from "./images/Flags 6.png";
import Flag7 from "./images/Flags 7.png";
import Flag8 from "./images/Flags 8.png";
import Flag9 from "./images/Flags 9.png";
import Outline1 from "./images/Silhouette 1.png";
import Outline2 from "./images/Silhouette 2.png";
import Outline3 from "./images/Silhouette 3.png";
import Outline4 from "./images/Silhouette 4.png";
import Outline5 from "./images/Silhouette 5.png";
import Outline6 from "./images/Silhouette 6.png";
import Outline7 from "./images/Silhouette 7.png";
import Outline8 from "./images/Silhouette 8.png";
import Outline9 from "./images/Silhouette 9.png";

import type { JSX } from "react";

/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "gone-yesterday";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mx-auto mb-6 grid max-w-3xl grid-cols-3 gap-4">
        <div>
          <Image src={Outline1} height={124} className={"mx-auto"} />
        </div>
        <div>
          <Image src={Flag1} height={124} className={"mx-auto"} />
        </div>
        <div>
          _ _ _ _ _ _ _ _ &nbsp;{" "}
          <span className="border-2 border-white">_</span> _ _ _
        </div>

        <div>
          <Image src={Outline2} height={124} className={"mx-auto"} />
        </div>
        <div>
          <Image src={Flag2} height={124} className={"mx-auto"} />
        </div>
        <div>
          _ _ _ _ _ _ <span className="border-2 border-white">_</span> &nbsp; _
          _ _ _ _
        </div>

        <div>
          <Image src={Outline3} height={124} className={"mx-auto"} />
        </div>
        <div>
          <Image src={Flag3} height={124} className={"mx-auto"} />
        </div>
        <div>
          <span className="border-2 border-white">_</span> _ _ _ _ &nbsp; _ _
          &nbsp; _ _ _ _ _ _ _
        </div>

        <div>
          <Image src={Outline4} height={124} className={"mx-auto"} />
        </div>
        <div>
          <Image src={Flag4} height={124} className={"mx-auto"} />
        </div>
        <div>
          _ _ _ _ _ _ &nbsp; _ _ &nbsp; _ _. &nbsp; _ _ _{" "}
          <span className="border-2 border-white">_</span>
        </div>

        <div>
          <Image src={Outline5} height={124} className={"mx-auto"} />
        </div>
        <div>
          <Image src={Flag5} height={124} className={"mx-auto"} />
        </div>
        <div>
          _ _ <span className="border-2 border-white">_</span> _ _ _ _ _ _
          &nbsp; _ _ _ _
        </div>

        <div>
          <Image src={Outline6} height={124} className={"mx-auto"} />
        </div>
        <div>
          <Image src={Flag6} height={124} className={"mx-auto"} />
        </div>
        <div>
          _ _ _ <span className="border-2 border-white">_</span> _ &nbsp; _ _ _
          _ _ _ _
        </div>

        <div>
          <Image src={Outline7} height={124} className={"mx-auto"} />
        </div>
        <div>
          <Image src={Flag7} height={124} className={"mx-auto"} />
        </div>
        <div>
          _ _ _ _ _ _ _ _ _ &nbsp; _ _ _ _{" "}
          <span className="border-2 border-white">_</span> _ _
        </div>

        <div>
          <Image src={Outline8} height={124} className={"mx-auto"} />
        </div>
        <div>
          <Image src={Flag8} height={124} className={"mx-auto"} />
        </div>
        <div>
          _ _ _ _ _ _ <span className="border-2 border-white">_</span> &nbsp; _
          _ _ _ _ _
        </div>

        <div>
          <Image src={Outline9} height={124} className={"mx-auto"} />
        </div>
        <div>
          <Image src={Flag9} height={124} className={"mx-auto"} />
        </div>
        <div>
          _ _ _ _ _ ' _ &nbsp; _ _ _ _{" "}
          <span className="border-2 border-white">_</span> _ _ _
        </div>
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
      <a href="https://docs.google.com/document/d/1wR3oj_D-LvfRfs0QJLFT5cJxZQLohtroIJ6eQSoJxjw/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = null;
