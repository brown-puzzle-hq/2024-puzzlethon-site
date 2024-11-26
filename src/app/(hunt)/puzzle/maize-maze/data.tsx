import type { JSX } from "react";
/**
 * The puzzle ID is used to uniquely identify the puzzle in the database.
 * It should be equal to the name of the folder this file is currently under.
 * Feel free to make this creative, because the route to the puzzle will be
 * example.com/puzzle/puzzleId.
 */
export const puzzleId = "maize-maze";

/**
 * The `PuzzleBody` renders above the guess submission form. Put flavor text, images,
 * and interactive puzzle components here.
 */
export function PuzzleBody(): JSX.Element {
  return (
    <div>
      <div className="mb-6 text-center">
        <i>This is a metapuzzle. It uses answers from 10 of the feeders.</i>
      </div>

      <div className="mb-6 text-center">
        <i>This puzzle uses the layout of the maze.</i>
      </div>

      <div className="mx-auto mb-6 max-w-4xl">
        While walking through the maze, you stumble across a tiny maize maze,
        which happens to be laid out exactly the same as the maze... but this
        one's burning away!
      </div>

      <div className="mx-auto mb-6 max-w-4xl">
        There are two paths in the maize maze, each starting at a statue and
        finishing at a mushroom. When you traverse each path, you'll find
        letters on the ground. When you do, you must continue traveling
        straight.
      </div>

      <div className="mx-auto mb-6 max-w-4xl">
        How should you put out the burning corn?
      </div>

      <div>
        <ol>
          <li>數學題目</li>
          <li>Shiritori</li>
          <li>Previous Commute</li>
          <li>Prefix</li>
          <li>Incomplete Instrumentation</li>
          <li>Objections</li>
          <li>An Elementary Introduction to Spindle Choreography</li>
          <li>Triple Threat</li>
          <li>Flag Code</li>
          <li>Staze</li>
        </ol>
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
      <a href="https://docs.google.com/document/d/1nMd1LjL1a0zczmLgNin2mWWuVQmdRNHo1kL3CZ-d9Uk/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = `This is a metapuzzle. It uses answers from 10 of the feeders.

This puzzle uses the layout of the maze.

While walking through the maze, you stumble across a tiny maize maze, which happens to be laid out exactly the same as the maze... but this one's burning away!

There are two paths in the maize maze, each starting at a statue and finishing at a mushroom.
When you traverse each path, you'll find letters on the ground. When you do, you must continue traveling straight.

How should you put out the burning corn?

數學題目
Shiritori
Previous Commute
Prefix
Incomplete Instrumentation
Objections
An Elementary Introduction to Spindle Choreography
Triple Threat
Flag Code
Staze`;
