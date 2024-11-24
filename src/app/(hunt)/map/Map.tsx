"use client";
import "@pixi/events";
import { Stage, Container, Sprite } from "@pixi/react";
import { useMemo } from "react";

export type Block = {
  i: number; // Row index
  j: number; // Column index
  url: string; // Image URL
};

export default function Map({ blocks }: { blocks: Block[] }) {
  const backgroundUrl = "/map/background.png";

  // Initialize sprites
  const blockSize = 100;
  const sprites = useMemo(() => {
    return blocks.map(({ i, j, url }) => (
      <Sprite
        key={`${i}-${j}`}
        image={url}
        x={j * blockSize}
        y={i * blockSize}
        interactive={true}
        pointerdown={() => onClick("/")} // Handle click event
        pointerover={(event) => onHover(event.currentTarget)} // Handle hover event
        pointerout={(event) => onHoverOut(event.currentTarget)}
      />
    ));
  }, [blocks]);

  const onHover = (sprite: any) => {
    sprite.tint = 0xe72264; // Change the tint color on hover
    // sprite.scale.set(1.2); // Scale up the sprite on hover
  };

  const onHoverOut = (sprite: any) => {
    sprite.tint = 0xffffff; // Reset tint color
    // sprite.scale.set(1); // Reset scale
  };

  const onClick = (link: string) => {
    window.open(link, "_blank");
  };

  return (
    <Stage width={1000} height={1000}>
      <Sprite image={backgroundUrl}></Sprite>
      <Container>{sprites}</Container>
    </Stage>
  );

  //   return (
  //     <div>
  //       <Stage width={window.innerWidth * .8} height={window.innerHeight * .8} options={{ background: 0x1099bb /*, resizeTo: window */ }}>
  //         <Sprite image={bunnyUrl} x={300} y={150} />
  //         <Sprite image={bunnyUrl} x={500} y={150} />
  //         <Sprite
  //           image={bunnyUrl}
  //           x={400}
  //           y={200}
  //           interactive={true}
  //           pointerdown={() => onClick("/")} // Handle click event
  //           pointerover={(event) => onHover(event.currentTarget)} // Handle hover event
  //           pointerout={(event) => onHoverOut(event.currentTarget)}
  //           anchor={0.5} // Center the sprite
  //         />

  //         <Container x={200} y={200}>
  //           <Text
  //             text="Hello World"
  //             anchor={0.5}
  //             x={220}
  //             y={150}
  //             // filters={[blurFilter]}
  //             style={
  //               new TextStyle({
  //                 align: "center",
  //                 fill: "0xffffff",
  //                 fontSize: 50,
  //                 letterSpacing: 20,
  //                 dropShadow: true,
  //                 dropShadowColor: "#E72264",
  //                 dropShadowDistance: 6,
  //               })
  //             }
  //           />
  //         </Container>
  //       </Stage>
  //     </div>
  //   );
}
