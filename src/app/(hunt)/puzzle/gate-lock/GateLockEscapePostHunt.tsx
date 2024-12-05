"use client";
import { useEffect, useState } from "react";
import { toast } from "~/hooks/use-toast";
import Image from "next/image";

export default function GateLockEscape() {
  const [showImage, setShowImage] = useState(false);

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
        setShowImage(true); // Show the victory image
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    // Cleanup the event listener on component unmount
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);
  return (
    <>
      {showImage && (
        <Image
          width={800}
          height={400}
          src="/victory/WinningScreen.png"
          alt="Winning screen"
          className="my-auto p-4"
        />
      )}
    </>
  );
}
