"use client";
import { useEffect } from "react";
import { toast } from "~/hooks/use-toast";
import { insertGuess } from "../actions";
import { puzzleId } from "./data";

export default function GateLockEscape() {
  const insertCorrectGuess = async () => {
    await insertGuess(puzzleId, "ESCKEY");
  };

  // Add event listener for keydown events
  useEffect(() => {
    const handleKeyDown = async (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        console.log("Escape key pressed");
        toast({
          className: "bg-emerald-300",
          title: "Congratulations on completing puzzlethon 🥳!",
          description: "You have escaped from the maze.",
        });
        await insertCorrectGuess();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
  return <></>;
}
