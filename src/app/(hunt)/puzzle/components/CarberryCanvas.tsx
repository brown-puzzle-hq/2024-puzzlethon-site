"use client";
import "@pixi/events";
import { Stage, Sprite } from "@pixi/react";
import { useState } from "react";

export default function Canvas({
  images,
  url,
}: {
  images: string[];
  url: string;
}) {
  const [draggingSprite, setDraggingSprite] = useState<any>(null);
  const [draggingOffset, setDraggingOffset] = useState<any>(null);
  const [positions, setPositions] = useState<{
    [key: number]: { x: number; y: number };
  }>(
    images.reduce(
      (acc, _, index) => {
        const x = (index % 6) * (1000 / 6) + 1000 / (2 * 6);
        const y =
          Math.floor(index / 6) * (1000 / Math.ceil(images.length / 6)) +
          1000 / (2 * Math.ceil(images.length / 6));
        acc[index] = { x, y };
        return acc;
      },
      {} as { [key: number]: { x: number; y: number } },
    ),
  );

  const onDragStart = (event: any) => {
    const sprite = event.currentTarget;
    if (sprite) {
      sprite.alpha = 0.5;
      sprite.data = event.data;
      sprite.dragging = true;
      setDraggingSprite(sprite);
      setDraggingOffset({
        x: sprite.x - event.data.global.x,
        y: sprite.y - event.data.global.y,
      });
    }
  };

  const onDragEnd = () => {
    if (draggingSprite) {
      draggingSprite.alpha = 1;
      draggingSprite.dragging = false;
      draggingSprite.data = null;
      setDraggingSprite(null);
    }
  };

  const onDragMove = (event: any) => {
    if (draggingSprite && draggingSprite.dragging) {
      const newPosition = draggingSprite.data!.getLocalPosition(
        draggingSprite.parent,
      );
      const newX = newPosition.x + draggingOffset.x;
      const newY = newPosition.y + draggingOffset.y;
      draggingSprite.x = newX;
      draggingSprite.y = newY;

      // Update the position in the state
      setPositions((prevPositions) => ({
        ...prevPositions,
        [draggingSprite.index]: { x: newX, y: newY },
      }));
    }
  };

  const width = 1000;
  const height = 1000;
  const columns = 6; // Number of columns
  const rows = Math.ceil(images.length / columns); // Calculate rows based on total images

  return (
    <Stage
      width={width}
      height={height}
      options={{ background: 0x1099bb }}
      className="rounded-md border-8 border-blue-300"
      onPointerMove={onDragMove} // Track mouse movement globally
      onPointerUp={onDragEnd} // Handle pointer up globally
      onPointerOut={onDragEnd} // Handle pointer up outside globally
    >
      {images.map((image, index) => (
        <Sprite
          key={`image-${index}`}
          image={`${url}${image}`}
          x={positions[index]!.x}
          y={positions[index]!.y}
          width={75}
          height={75}
          interactive
          cursor="pointer"
          anchor={0.5}
          pointerdown={onDragStart}
          index={index} // Custom property to identify the sprite
        />
      ))}
    </Stage>
  );
}
