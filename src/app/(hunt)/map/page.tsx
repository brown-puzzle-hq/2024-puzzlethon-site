import "@pixi/events";
import Map, { Block } from "./Map";
import { auth } from "~/server/auth/auth";
import { db } from "~/server/db";
import { guesses } from "~/server/db/schema";
import { eq } from "drizzle-orm";

// Convert puzzleIds to blocks
type BlockMap = Record<string, Block[]>;

const puzzleToBlocks: BlockMap = {
  example: [
    { i: 0, j: 0, url: "/map/block.png" },
    { i: 1, j: 1, url: "/map/shape.png" },
  ],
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
    const newBlocks = puzzleToBlocks[solve.puzzleId];
    if (newBlocks) {
      blocks = blocks.concat(newBlocks);
    }
  }

  blocks = blocks.concat(puzzleToBlocks["example"]!);

  return (
    <div>
      <Map blocks={blocks} />
    </div>
  );
}
