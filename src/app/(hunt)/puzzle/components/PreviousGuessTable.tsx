import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { guesses } from "~/server/db/schema";
import { formatTime } from "~/lib/utils";

export default function PreviousGuessTable({
  previousGuesses,
}: {
  previousGuesses: (typeof guesses.$inferSelect)[];
}) {
  return (
    <div className="justify-center">
      <Table>
        <TableBody>
          {previousGuesses
            .sort((a, b) => b.submitTime.getTime() - a.submitTime.getTime())
            .map((guess) => (
              <TableRow key={guess.id}>
                <TableCell className="w-fit max-w-0 overflow-hidden text-ellipsis">
                  {guess.guess}
                </TableCell>
                <TableCell className="w-[8%] overflow-hidden">
                  {guess.isCorrect ? (
                    <p className="text-emerald-600">CORRECT</p>
                  ) : (
                    <p className="text-rose-600">INCORRECT</p>
                  )}
                </TableCell>
                <TableCell className="hidden w-[17.7%] max-w-0 overflow-hidden text-ellipsis whitespace-nowrap text-left sm:table-cell">
                  {formatTime(guess.submitTime)}
                </TableCell>
              </TableRow>
            ))}
        </TableBody>
      </Table>
    </div>
  );
}
