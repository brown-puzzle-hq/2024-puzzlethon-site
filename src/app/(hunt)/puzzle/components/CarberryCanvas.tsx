"use client";
import "@pixi/events";
import { Stage, Sprite } from "@pixi/react";

export default function Canvas({
  images,
  url,
}: {
  images: string[];
  url: string;
}) {
  const onDragStart = (event: any) => {
    const sprite = event.currentTarget;
    if (sprite) {
      sprite.alpha = 0.5; // Reduce opacity while dragging
      sprite.data = event.data; // Store interaction data
      sprite.dragging = true; // Set dragging to true
    }
  };

  const onDragEnd = (event: any) => {
    const sprite = event.currentTarget;
    sprite.alpha = 1;
    sprite.dragging = false;
    sprite.data = null;
  };

  const onDragMove = (event: any) => {
    const sprite = event.currentTarget;
    if (sprite.dragging) {
      const newPosition = sprite.data!.getLocalPosition(sprite.parent);
      sprite.x = newPosition.x;
      sprite.y = newPosition.y;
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
    >
      {images.map((image, index) => {
        const x = (index % columns) * (width / columns) + width / (2 * columns);
        const y =
          Math.floor(index / columns) * (height / rows) + height / (2 * rows);

        return (
          <Sprite
            key={`image-${index}`}
            image={`${url}${image}`}
            x={x}
            y={y}
            width={75}
            height={75}
            interactive
            cursor="pointer"
            anchor={0.5}
            pointerdown={onDragStart}
            pointerup={onDragEnd}
            pointerupoutside={onDragEnd}
            pointermove={onDragMove}
          />
        );
      })}
    </Stage>
  );
}
