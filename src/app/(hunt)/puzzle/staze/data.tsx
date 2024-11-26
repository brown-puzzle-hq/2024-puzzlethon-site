/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "staze";
import Image from "next/image";
import map from "./images/map.png";

import type { JSX } from "react";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <p>
        In a race across the contiguous states, you’ll have to avoid some states
        to stay safe. You’ve also been provided a map of where to go, but you
        only have time to worry about initials.
      </p>
      <table className="mx-auto mb-6 mt-8 min-w-full table-auto border-collapse text-center">
        <tbody>
          <tr>
            <td className="border border-white px-4 py-2">Envy</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Empty</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Ammo</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Kiss</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Eye-ah</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Aisle</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2"></td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Inch</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Identification</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Northeast</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Miss</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2"></td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Smallest 3 (3)</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">"North" (2)</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">“South” (2)</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Starts with U</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">“West”</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">"Sweet home"</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">
              With 2 southernmost capitals (2)
            </td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Derby</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">Garden State</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">
              Home of Independent Sanders
            </td>
          </tr>
        </tbody>
      </table>
      <div className="flex justify-center py-4">
        <Image width={500} height={500} src={map} alt="Map" />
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
      <a href="https://docs.google.com/document/d/1cwy6T4li33uyURaNr7l4ncC179Psve8FtMMMk79yPpc/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = null;
