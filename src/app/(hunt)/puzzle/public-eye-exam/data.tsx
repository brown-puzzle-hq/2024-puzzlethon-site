import Image, { StaticImageData } from "next/image";
import { and, eq, inArray } from "drizzle-orm";
import { redirect } from "next/navigation";
import { auth } from "~/server/auth/auth";
import { db } from "~/server/db/index";
import { guesses } from "~/server/db/schema";
import publicEyeExamBlur0 from "./images/publiceyeexamblur0.png";
import publicEyeExamBlur1 from "./images/publiceyeexamblur1.png";
import publicEyeExamBlur2 from "./images/publiceyeexamblur2.png";
import publicEyeExamBlur3 from "./images/publiceyeexamblur3.png";
import publicEyeExamBlur4 from "./images/publiceyeexamblur4.png";
import publicEyeExamBlur5 from "./images/publiceyeexamblur5.png";

import type { JSX } from "react";
import PostHuntDialog from "../components/PostHuntDialog";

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

export async function PuzzleBody() {
  const session = await auth();

  const feeders = [
    "redacted",
    "bloodsuckers",
    "record-time",
    "gone-yesterday",
    "who-am-i",
  ];

  var solvedFeeders = 0;

  if (!session?.user?.id) {
    solvedFeeders = 5;
  } else {
    solvedFeeders = (
      await db.query.guesses.findMany({
        where: and(
          inArray(guesses.puzzleId, feeders),
          eq(guesses.teamId, session.user.id),
          eq(guesses.isCorrect, true),
        ),
      })
    ).length;
  }

  const countToImage: Record<number, StaticImageData> = {
    0: publicEyeExamBlur0,
    1: publicEyeExamBlur1,
    2: publicEyeExamBlur2,
    3: publicEyeExamBlur3,
    4: publicEyeExamBlur4,
    5: publicEyeExamBlur5,
  };

  const image = countToImage[solvedFeeders]!;

  return (
    <>
      <div>
        <div className="mb-6 text-center">
          <i>This is a metapuzzle. It uses answers from 5 of the feeders.</i>
        </div>

        <div className="mx-auto mb-6 max-w-4xl">
          You've come upon a very unconventional ophthalmologist. She makes you
          take this eye exam five times in a row, scoring you by sums of letter
          values. But right now your eyes are darting around...
        </div>

        <div className="mx-auto mb-6 max-w-4xl">
          What do you need to exhibit to pass the eye exam?
        </div>

        <div className="mx-auto mb-6 max-w-4xl text-center">
          <span className="border-2 border-white">_ _</span> _ _{" "}
          <span className="border-2 border-white">_ _ _ _ _</span> _ _{" "}
          <span className="border-2 border-white">_ _ _ _</span>
        </div>

        <div className="mx-auto mb-6 max-w-4xl text-center">
          _ _ <span className="border-2 border-white">_ _</span> _ _{" "}
          <span className="border-2 border-white">_ _</span> _ _ _ _ _ _ _ _ _ _
          _ _ _ <span className="border-2 border-white">_ _ _ _</span> _ _ _ _ _
          _ _ _ _ _ _ _ _ _ _ _
        </div>

        <div className="mx-auto mb-6 max-w-4xl text-center">
          <span className="border-2 border-white">_</span>{" "}
          <span className="border-2 border-white">_ _</span> _ _{" "}
          <span className="border-2 border-white">_</span>
        </div>

        <div className="mx-auto mb-6 max-w-4xl text-center">
          <span className="border-2 border-white">_</span> _ _{" "}
          <span className="border-2 border-white">_</span> _ _{" "}
          <span className="border-2 border-white">_ _</span>
        </div>

        <div className="mx-auto mb-6 max-w-4xl text-center">
          <span className="border-2 border-white">_</span>{" "}
          <span className="border-2 border-white">_ _</span>{" "}
          <span className="border-2 border-white">_ _ _ _ _</span> _
        </div>

        <div className="mb-6 flex justify-center">
          <Image
            width={1530 * 0.2}
            height={2400 * 0.2}
            src={image}
            alt={`Public eye exam blur ${solvedFeeders}`}
          />
        </div>
      </div>
    </>
  );
}

/**
 * The `SolutionBody` renders in the solution page.
 * If there are no solutions available, return null.
 */
export function SolutionBody(): JSX.Element | null {
  return (
    <div className="test-center hover:underline">
      <a href="https://docs.google.com/spreadsheets/d/1e-5yjCpyKwk-I4YnSySet2N0s27XP1Xl3A3vfZscGNo/edit?usp=sharing">
        Solution
      </a>
    </div>
  );
}

export const copyText = `You've come upon a very unconventional ophthalmologist. She makes you take this eye exam five times in a row, scoring you by sums of letter values; but your eyes are darting around... what do you need to exhibit to pass the eye exam?

(_ _) _ _ (_ _ _ _ _) _ _ (_ _ _ _)

_ _ (_ _) _ _ (_ _) _ _ _ _ _ _ _ _ _ _ _ _ _ (_ _ _ _) _ _ _ _ _ _ _ _ _ _ _ _ _ _ _ _

(_) (_ _) _ _ (_)

(_) _ _ (_) _ _ (_ _)

(_) (_ _) (_ _ _ _ _) _

See puzzle page for full image.`;
