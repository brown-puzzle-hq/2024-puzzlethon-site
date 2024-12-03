import { insertUnlock } from "./app/(hunt)/puzzle/actions";
import { auth } from "./server/auth/auth";
import { db } from "./server/db";
import { teams, guesses, hints, unlocks } from "./server/db/schema";
import { and, count, eq, ne } from "drizzle-orm";
import { redirect } from "next/navigation";

// NOTE: Account for daylight savings time
// All times are in ISO
// https://greenwichmeantime.com/articles/clocks/iso/

/** REGISTRATION AND HUNT START */
export const REGISTRATION_START_TIME = new Date("2024-11-17T17:00:00.000Z");
// TODO: IMPLEMENT REGISTRATION END
export const REGISTRATION_END_TIME = new Date("2027-11-24T17:00:00Z");
export const HUNT_START_TIME = new Date("2024-11-24T17:00:00.000Z");
export const HUNT_END_TIME = new Date("2024-12-01T17:00:00Z");
export const NUMBER_OF_GUESSES_PER_PUZZLE = 20;

/** PUZZLE UNLOCK SYSTEM
 * WARNING: make sure that everything here is a valid puzzle ID.
 * You should really avoid changing anything here after the hunt starts
 */

/** Puzzles available at the beginning of the hunt that will never need to be unlocked by the team.
 * This is currently set to the first puzzle in the database alphabetically.
 */
export const INITIAL_PUZZLES = ["triple-threat", "carberry"];

export const numbersToPuzzles: Record<number, string> = {
  1: "triple-threat",
  2: "carberry",
  3: "redacted",
  4: "bould-idea",
  5: "objections",
  6: "who-am-i",
  7: "spindle-choreography",
  8: "shiritori",
  9: "previous-commute",
  10: "bloodsuckers",
  11: "prefix",
  12: "public-eye-exam",
  13: "maize-maze",
  14: "prada",
  15: "flag-code",
  16: "carberry-2",
  17: "math",
  18: "record-time",
  19: "gone-yesterday",
  20: "alice",
  21: "staze",
  22: "incomplete-instrumentation",
  23: "gate-lock",
};

export const puzzlesToNumbers: Record<string, number> = {
  "triple-threat": 1,
  carberry: 2,
  redacted: 3,
  "bould-idea": 4,
  objections: 5,
  "who-am-i": 6,
  "spindle-choreography": 7,
  shiritori: 8,
  "previous-commute": 9,
  bloodsuckers: 10,
  prefix: 11,
  "public-eye-exam": 12,
  "maize-maze": 13,
  prada: 14,
  "flag-code": 15,
  "carberry-2": 16,
  math: 17,
  "record-time": 18,
  "gone-yesterday": 19,
  alice: 20,
  staze: 21,
  "incomplete-instrumentation": 22,
  "gate-lock": 23,
};

export const puzzleUnlockMap: Record<number, number[]> = {
  0: [],
  1: [3],
  2: [4],
  3: [5, 7],
  4: [6, 17, 15],
  5: [3, 7, 9, 11, 13],
  6: [4, 8],
  7: [],
  8: [6, 10, 12, 22],
  9: [5, 11, 13, 15],
  10: [8, 12, 21, 22, 23],
  11: [5, 9, 13, 18, 20],
  12: [8, 10, 14, 17, 19, 22],
  13: [5, 9, 11, 15, 19],
  14: [12, 16, 17, 19],
  15: [4, 9, 13, 17, 19],
  16: [14, 18, 22],
  17: [4, 12, 14, 15, 19],
  18: [11, 16, 20, 22],
  19: [12, 13, 14, 15, 17],
  20: [11, 18, 21],
  21: [10, 20, 23],
  22: [8, 10, 12, 16, 18],
  23: [],
};

/** Returns the next unlock after a puzzle is solved.
 */
export function getNextUnlocks(puzzleId: string) {
  const puzzleNumber = puzzlesToNumbers[puzzleId];
  if (!puzzleNumber) {
    return [];
  }

  const unlockedPuzzles = puzzleUnlockMap[puzzleNumber];
  if (!unlockedPuzzles) {
    return [];
  }

  return unlockedPuzzles.map((number) => numbersToPuzzles[number]!)!;
}

/** Handles puzzle unlocks after a puzzle is solved.
 * This is currently set to a sequential unlock, sorted alphabetically by puzzle name.
 */
export async function unlockPuzzleAfterSolve(teamId: string, puzzleId: string) {
  const nextPuzzles = getNextUnlocks(puzzleId);
  if (nextPuzzles) {
    await insertUnlock(teamId, nextPuzzles);
  }
}

/** Checks whether a team has completed the hunt. This is called every time
 * a team submits a correct guess for a puzzle.
 */
export async function checkFinishHunt(teamId: string, puzzleId: string) {
  // let query = await db.select({ count: count() }).from(puzzles);
  // const numberOfPuzzles = query[0] ? query[0].count : 0;

  // query = await db
  //   .select({ count: count() })
  //   .from(guesses)
  //   .where(and(eq(guesses.teamId, teamId), guesses.isCorrect));
  // const numberOfSolves = query[0] ? query[0].count : 0;

  // if (numberOfPuzzles === numberOfSolves) {
  //   await db
  //     .update(teams)
  //     .set({ finishTime: new Date() })
  //     .where(eq(teams.id, teamId));
  // }
  if (puzzleId == "gate-lock") {
    await db
      .update(teams)
      .set({ finishTime: new Date() })
      .where(eq(teams.id, teamId));
  }
}

/* HINTING SYSTEM
 * Teams currently get a hint request every three hours since the start of the hunt.
 * Teams cannot have more than one outstanding request at a time.
 */

/** Calculates the total number of hints given to a team */
export function getTotalHints(teamId: string) {
  const initialNumberOfHints = 1;
  const currentTime = new Date();
  const timeDifference = currentTime.getTime() - HUNT_START_TIME.getTime(); // In milliseconds
  const rate = 12 * 60 * 60 * 1000; // 24 hours in milliseconds
  return initialNumberOfHints + Math.floor(timeDifference / rate);
}

/** Calculates the total number of hints available to a team */
export async function getNumberOfHintsRemaining(teamId: string) {
  const totalHints = getTotalHints(teamId);
  const query = await db
    .select({ count: count() })
    .from(hints)
    .where(and(eq(hints.teamId, teamId), ne(hints.status, "refunded")));
  const usedHints = query[0]?.count ? query[0].count : 0;
  return totalHints - usedHints;
}

/** Solution drop system */

/** Checks whether the user can view the solution.
 * WARNING: make sure to exclude certain puzzles if the solutions aren't available.
 */
export async function canViewSolution(puzzleId: string) {
  // If the hunt has ended, anyone can view solutions
  if (new Date() > HUNT_END_TIME) {
    return true;
  }

  // If the hunt has not ended, users must be signed-in 
  // And have solved the puzzle
  const session = await auth()!;
  if (!session?.user?.id) {
    redirect("/404");
  }

  const isSolved = !!(await db.query.guesses.findFirst({
    where: and(
      eq(guesses.teamId, session.user.id),
      eq(guesses.puzzleId, puzzleId),
      eq(guesses.isCorrect, true),
    ),
  }));

  return session.user.role == "admin" || isSolved || new Date() > HUNT_END_TIME;
}

/** Checks whether the user can view the puzzle. */
export async function canViewPuzzle(puzzleId: string) {
  // If the hunt has ended, anyone can view puzzles
  if (new Date() > HUNT_END_TIME) {
    return true;
  }

  // If the hunt has not ended, users must be signed-in 
  // And have unlocked the puzzle
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/404");
  }
  if (session.user.role == "admin") {
    return true;
  }

  const isUnlocked =
    (INITIAL_PUZZLES && INITIAL_PUZZLES.includes(puzzleId)) ||
    (await db.query.unlocks.findFirst({
      columns: { id: true },
      where: and(
        eq(unlocks.teamId, session.user.id),
        eq(unlocks.puzzleId, puzzleId),
      ),
    }));

  return isUnlocked;
}
