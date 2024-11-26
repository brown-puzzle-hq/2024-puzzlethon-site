import type { JSX } from "react";
/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "alice";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mb-6 text-center">
        <i>This is a metapuzzle. It uses answers from 4 of the feeders.</i>
      </div>

      <div className="mx-auto mb-6 max-w-4xl">
        You have come across the Queen of Hearts and the King of Clubs! They say
        that if you want to leave the maze, you must first defeat them in a
        poker match. You think your hand is good, but your opponents go all-in
        after the turn. Additionally, you saw them send one of their soldiers to
        the top of the deck. How do you know whether to call?
      </div>

      <div className="mx-auto mb-6 max-w-4xl">
        The flop and the turn are laid out before you:
      </div>

      <div className="mb-6 flex justify-center space-x-1">
        <div className="h-32 w-32 border border-white"></div>
        <div className="h-32 w-32 border border-white"></div>
        <div className="h-32 w-32 border border-white"></div>
        <div className="h-32 w-32 border border-white"></div>
      </div>

      <table className="mx-auto mb-6 min-w-full table-auto border-collapse text-center">
        <thead>
          <tr>
            <th className="w-1/4 border border-white px-4 py-2">Round</th>
            <th className="w-1/4 border border-white px-4 py-2">Your Hand</th>
            <th className="w-1/4 border border-white px-4 py-2">Their Hand</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-white px-4 py-2">1</td>
            <td className="border border-white px-4 py-2">3♣️, 6♥️</td>
            <td className="border border-white px-4 py-2">3♠️, K♦️</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">2</td>
            <td className="border border-white px-4 py-2">2♥️, 5♥️</td>
            <td className="border border-white px-4 py-2">A♠️, 3♣️</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">3</td>
            <td className="border border-white px-4 py-2">5♥️, 6♦️</td>
            <td className="border border-white px-4 py-2">6♠️, 7♣️</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">4</td>
            <td className="border border-white px-4 py-2">Q♦️, 8♠️</td>
            <td className="border border-white px-4 py-2">A♠️, 8♣️</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">5</td>
            <td className="border border-white px-4 py-2">10♣️, 7♦️</td>
            <td className="border border-white px-4 py-2">K♣️, J♠️</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">6</td>
            <td className="border border-white px-4 py-2">5♦️, 5♠️</td>
            <td className="border border-white px-4 py-2">5♣️, A♦️</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">7</td>
            <td className="border border-white px-4 py-2">A♦️, Q♣️</td>
            <td className="border border-white px-4 py-2">Q♠️, Q♦️</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">8</td>
            <td className="border border-white px-4 py-2">5♥️, 9♦️</td>
            <td className="border border-white px-4 py-2">9♠️, K♦️</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">9</td>
            <td className="border border-white px-4 py-2">4♥️, 9♣️</td>
            <td className="border border-white px-4 py-2">4♦️, 10♦️</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">10</td>
            <td className="border border-white px-4 py-2">9♥️, 9♠️</td>
            <td className="border border-white px-4 py-2">A♥️, Q♣️</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">11</td>
            <td className="border border-white px-4 py-2">A♠️, 5♣️</td>
            <td className="border border-white px-4 py-2">A♥️, 7♦️</td>
          </tr>
          <tr>
            <td className="border border-white px-4 py-2">12</td>
            <td className="border border-white px-4 py-2">2♣️, 3♣️</td>
            <td className="border border-white px-4 py-2">10♣️, K♣️</td>
          </tr>
        </tbody>
      </table>

      <div className="mx-auto max-w-4xl text-center">
        A♥️, ... , K♣️ : A, ... , Z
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
      <a href="https://docs.google.com/document/d/1rdD-tHWmNbVsZs_sQTIZxHjkc-dwOKxAnduYYlubl5s/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = `This is a metapuzzle. It uses answers from 4 of the feeders.

You have come across the Queen of Hearts and the King of Clubs! They say that if you want to leave the maze, you must first defeat them in a poker match.
You think your hand is good, but your opponents go all-in after the turn. Additionally, you saw them send one of their soldiers to the top of the deck. How do you know whether to call?

The flop and the turn are laid out before you:

Round\tYour Hand\tTheir Hand
1\t3♣️, 6♥️\t3♠️, K♦️
2\t2♥️, 5♥️\tA♠️, 3♣️
3\t5♥️, 6♦️\t6♠️, 7♣️
4\tQ♦️, 8♠️\tA♠️, 8♣️
5\t10♣️, 7♦️\tK♣️, J♠️
6\t5♦️, 5♠️\t5♣️, A♦️
7\tA♦️, Q♣️\tQ♠️, Q♦️
8\t5♥️, 9♦️\t9♠️, K♦️
9\t4♥️, 9♣️\t4♦️, 10♦️
10\t9♥️, 9♠️\tA♥️, Q♣️
11\tA♠️, 5♣️\tA♥️, 7♦️
12\t2♣️, 3♣️\t10♣️, K♣️

\tA♥️, ... , K♣️ : A, ... , Z\t`;
