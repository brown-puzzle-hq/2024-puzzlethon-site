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
  return <div>
    <div className="text-center mb-6"><i>This is a metapuzzle. It uses answers from 4 of the feeders.</i></div>

    <div className="max-w-4xl mx-auto mb-6">
      You have come across the Queen of Hearts and the King of Clubs! They say that if you 
      want to leave the maze, you must first defeat them in a poker match. You think your hand is good, but 
      your opponents go all-in after the turn. Additionally, you saw them send one of their soldiers to the top of the 
      deck. How do you know whether to call?</div>

    <div className="max-w-4xl mx-auto mb-6">The flop and the turn are laid out before you:</div>

    <div className="flex space-x-1 justify-center mb-6">
      <div className="border border-black w-32 h-32"></div>
      <div className="border border-black w-32 h-32"></div>
      <div className="border border-black w-32 h-32"></div>
      <div className="border border-black w-32 h-32"></div>
    </div>

    <table className="min-w-full table-auto border-collapse mx-auto mb-6 text-center">
    <thead>
      <tr>
        <th className="border border-black px-4 py-2 w-1/4">Round</th>
        <th className="border border-black px-4 py-2 w-1/4">Your Hand</th>
        <th className="border border-black px-4 py-2 w-1/4">Their Hand</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td className="border border-black px-4 py-2">1</td>
        <td className="border border-black px-4 py-2">3♣️, 6♥️</td>
        <td className="border border-black px-4 py-2">3♠️, K♦️</td>
      </tr>
      <tr>
        <td className="border border-black px-4 py-2">2</td>
        <td className="border border-black px-4 py-2">2♥️, 5♥️</td>
        <td className="border border-black px-4 py-2">A♠️, 3♣️</td>
      </tr>
      <tr>
        <td className="border border-black px-4 py-2">3</td>
        <td className="border border-black px-4 py-2">5♥️, 6♦️</td>
        <td className="border border-black px-4 py-2">6♠️, 7♣️</td>
      </tr>
      <tr>
        <td className="border border-black px-4 py-2">4</td>
        <td className="border border-black px-4 py-2">Q♦️, 8♠️</td>
        <td className="border border-black px-4 py-2">A♠️, 8♣️</td>
      </tr>
      <tr>
        <td className="border border-black px-4 py-2">5</td>
        <td className="border border-black px-4 py-2">10♣️, 7♦️</td>
        <td className="border border-black px-4 py-2">K♣️, J♠️</td>
      </tr>
      <tr>
        <td className="border border-black px-4 py-2">6</td>
        <td className="border border-black px-4 py-2">5♦️, 5♠️</td>
        <td className="border border-black px-4 py-2">5♣️, A♦️</td>
      </tr>
      <tr>
        <td className="border border-black px-4 py-2">7</td>
        <td className="border border-black px-4 py-2">A♦️, Q♣️</td>
        <td className="border border-black px-4 py-2">Q♠️, Q♦️</td>
      </tr>
      <tr>
        <td className="border border-black px-4 py-2">8</td>
        <td className="border border-black px-4 py-2">5♥️, 9♦️</td>
        <td className="border border-black px-4 py-2">9♠️, K♦️</td>
      </tr>
      <tr>
        <td className="border border-black px-4 py-2">9</td>
        <td className="border border-black px-4 py-2">4♥️, 9♣️</td>
        <td className="border border-black px-4 py-2">4♦️, 10♦️</td>
      </tr>
      <tr>
        <td className="border border-black px-4 py-2">10</td>
        <td className="border border-black px-4 py-2">9♥️, 9♠️</td>
        <td className="border border-black px-4 py-2">A♥️, Q♣️</td>
      </tr>
      <tr>
        <td className="border border-black px-4 py-2">11</td>
        <td className="border border-black px-4 py-2">A♠️, 5♣️</td>
        <td className="border border-black px-4 py-2">A♥️, 7♦️</td>
      </tr>
      <tr>
        <td className="border border-black px-4 py-2">12</td>
        <td className="border border-black px-4 py-2">2♣️, 3♣️</td>
        <td className="border border-black px-4 py-2">10♣️, K♣️</td>
      </tr>
    </tbody>
  </table>

    <div className="max-w-4xl mx-auto text-center">A♥️, ... , K♣️ : A, ... , Z</div>

  </div>;
}

/**
 * The `SolutionBody` renders in the solution page.
 * If there are no solutions available, return null.
 */
export function SolutionBody(): JSX.Element | null {
  return null;
  // return <div className="text-center">This is an example solution.</div>;
}

export const copyText = null;