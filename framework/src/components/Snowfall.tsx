import { useState } from "react";
import type { CSSProperties } from "react";

const flakesCount = 50;

function createFlakes(): CSSProperties[] {
  const flakes: CSSProperties[] = [];
  for (let i = 0; i < flakesCount; i++) {
    flakes.push({
      left: `${Math.random() * 100}vw`,
      animationDuration: `${Math.random() * 5 + 5}s`,
      animationDelay: `${-Math.random() * 10}s`,
      opacity: Math.random() * 0.5 + 0.5,
      fontSize: `${Math.random() * 12 + 10}px`,
    });
  }
  return flakes;
}

export function Snowfall() {
  const [flakes] = useState(createFlakes);

  return (
    <>
      {flakes.map((style, index) => (
        <div key={index} className="js-snowflake" style={style} />
      ))}
    </>
  );
}
