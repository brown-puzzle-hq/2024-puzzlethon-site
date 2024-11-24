import "@pixi/events";
import Map, { Block } from "./Map";
import { auth } from "~/server/auth/auth";
import { db } from "~/server/db";
import { guesses } from "~/server/db/schema";
import { eq } from "drizzle-orm";

// Convert puzzleIds to blocks
type BlockMap = Record<number, Block[]>;

const puzzleToNumber: Record<string, number> = {
  "puzzle-0": 0,
  "puzzle-1": 1,
  "puzzle-2": 2,
  "puzzle-3": 3,
  "puzzle-4": 4,
  "puzzle-5": 5,
  "puzzle-6": 6,
  "puzzle-7": 7,
  "puzzle-8": 8,
  "puzzle-9": 9,
  "puzzle-10": 10,
  "puzzle-11": 11,
  "puzzle-12": 12,
  "puzzle-13": 13,
  "puzzle-14": 14,
  "puzzle-15": 15,
  "puzzle-16": 16,
  "puzzle-17": 17,
  "puzzle-18": 18,
  "puzzle-19": 19,
  "puzzle-20": 20,
  "puzzle-21": 21,
  "puzzle-22": 22,
  "puzzle-23": 23
}

const numberToBlocks: BlockMap = {
  0: [
    { i: 8, j: 0, url: "/map/block-8-0.png" }
  ],
  1: [
    { i: 8, j: 3, url: "/map/block-8-3.png" },
    { i: 8, j: 0, url: "/map/block-8-0.png" } //backwards
  ],
  2: [
    { i: 5, j: 0, url: "/map/block-5-0.png" },
    { i: 8, j: 0, url: "/map/block-8-0.png" } //backwards
  ],
  3: [
    { i: 8, j: 6, url: "/map/block-8-6.png" },
    { i: 8, j: 3, url: "/map/block-8-6.png" } //backwards
  ],
  4: [
    { i: 3, j: 0, url: "/map/block-3-0.png" },
    { i: 4, j: 1, url: "/map/block-4-1.png" },
    { i: 5, j: 0, url: "/map/block-5-0.png" } //backwards
  ],
  5: [
    { i: 6, j: 5, url: "/map/block-6-5.png" },
    { i: 8, j: 6, url: "/map/block-8-6.png" } //backwards
  ],
  6: [
    { i: 1, j: 0, url: "/map/block-1-0.png" },
    { i: 1, j: 1, url: "/map/block-1-1.png" },
    { i: 3, j: 0, url: "/map/block-3-0.png" } //backwards
  ],
  7: [/* doesn't unlock anything */
    { i: 8, j: 6, url: "/map/block-8-6.png" } //backwards REDUNDANT
  ],
  8: [
    { i: 0, j: 0, url: "/map/block-0-0.png" },
    { i: 0, j: 2, url: "/map/block-0-2.png" },
    { i: 1, j: 1, url: "/map/block-1-1.png" } //backwards
  ],
  9: [
    { i: 7, j: 2, url: "/map/block-7-2.png" },
    { i: 7, j: 2, url: "/map/block-6-5.png" } //backwards
  ],
  10: [
    { i: 0, j: 6, url: "/map/block-0-0.png" },
    { i: 0, j: 2, url: "/map/block-0-0.png" } //backwards
  ],
  11: [
    { i: 3, j: 8, url: "/map/block-3-8.png" },
    { i: 6, j: 5, url: "/map/block-6-5.png" } //backwards
  ],
  12: [
    { i: 2, j: 3, url: "/map/block-2-3.png" },
    { i: 0, j: 2, url: "/map/block-0-2.png" } //backwards
  ],
  13: [
    { i: 5, j: 2, url: "/map/block-5-2.png" },
    { i: 7, j: 2, url: "/map/block-5-2.png" }, //backwards
    { i: 6, j: 5, url: "/map/block-6-5.png" } //backwards
  ],
  14: [
    { i: 4, j: 4, url: "/map/block-4-4.png" },
    { i: 2, j: 3, url: "/map/block-2-3.png" } //backwards
  ],
  15: [
    { i: 4, j: 1, url: "/map/block-4-1.png" },
    { i: 5, j: 2, url: "/map/block-5-2.png" }, //backwards
    { i: 7, j: 2, url: "/map/block-7-2.png" } //backwards
  ],
  16: [
    { i: 2, j: 6, url: "/map/block-2-6.png" },
    { i: 4, j: 4, url: "/map/block-4-4.png" } //backwards
  ],
  17: [
    { i: 2, j: 2, url: "/map/block-2-2.png" },
    { i: 4, j: 1, url: "/map/block-4-1.png" } //backwards
  ],
  18: [
    { i: 3, j: 8, url: "/map/block-3-8.png" },
    { i: 2, j: 6, url: "/map/block-2-6.png" } //backwards
  ],
  19: [
    { i: 2, j: 3, url: "/map/block-2-3.png" }, //could also be backwards?
    { i: 5, j: 2, url: "/map/block-5-2.png" } //backwards
  ],
  20: [
    { i: 1, j: 8, url: "/map/block-1-8.png" },
    { i: 3, j: 8, url: "/map/block-3-8.png" } //backwards
  ],
  21: [
    { i: 1, j: 6, url: "/map/block-1-6.png" },
    { i: 1, j: 8, url: "/map/block-1-8.png" }, //could be backwards
    { i: 0, j: 6, url: "/map/block-0-6.png" } //could backwards
  ],
  22: [
    { i: 2, j: 6, url: "/map/block-2-6.png" },
    { i: 0, j: 2, url: "/map/block-0-2.png" },
  ],
  23: [
    { i: 0, j: 6, url: "/map/block-0-6.png" } //REDUNDANT
  ]
};

export default async function Home() {
  const session = await auth();
  if (!session?.user?.id) {
    return <div>Login to see the map.</div>;
  }

  const solves = await db.query.guesses.findMany({
    columns: { puzzleId: true },
    where: eq(guesses.isCorrect, true),
  });

  // Get unlocked blocks
  var blocks: Block[] = [];
  for (const solve of solves) {
    const number = puzzleToNumber[solve.puzzleId]!;
    const newBlocks = numberToBlocks[number];
    if (newBlocks) {
      blocks = blocks.concat(newBlocks);
    }
  }

  blocks = blocks.concat(numberToBlocks[1]!);

  return (
    <div>
      <Map blocks={blocks} />
    </div>
  );
}
