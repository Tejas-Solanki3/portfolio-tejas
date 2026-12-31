"use client";

import { useEffect, useRef, useState } from "react";

const SPRITE_SETS: Record<string, [number, number][]> = {
  idle: [[-3, -3]],
  alert: [[-7, -3]],
  scratchSelf: [
    [-5, 0],
    [-6, 0],
    [-7, 0],
  ],
  tired: [[-3, -2]],
  sleeping: [
    [-2, 0],
    [-2, -1],
  ],
  N: [
    [-1, -2],
    [-1, -3],
  ],
  NE: [
    [0, -2],
    [0, -3],
  ],
  E: [
    [-3, 0],
    [-3, -1],
  ],
  SE: [
    [-5, -1],
    [-5, -2],
  ],
  S: [
    [-6, -3],
    [-7, -2],
  ],
  SW: [
    [-5, -3],
    [-6, -1],
  ],
  W: [
    [-4, -2],
    [-4, -3],
  ],
  NW: [
    [-1, 0],
    [-1, -1],
  ],
};

export default function PikachuCompanion() {
  const [pos, setPos] = useState({ x: 120, y: 120 });
  const [sprite, setSprite] = useState<[number, number]>([-3, -3]);
  const [visible, setVisible] = useState(false);

  const mouseRef = useRef({ x: 120, y: 120 });
  const nekoRef = useRef({ x: 120, y: 120 });
  const frameRef = useRef(0);
  const idleTimeRef = useRef(0);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [visible]);

  useEffect(() => {
    const interval = setInterval(() => {
      frameRef.current += 1;
      const dx = nekoRef.current.x - mouseRef.current.x;
      const dy = nekoRef.current.y - mouseRef.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 48) {
        idleTimeRef.current += 1;
        if (idleTimeRef.current > 40) {
          const set = SPRITE_SETS.sleeping;
          setSprite(set[Math.floor(frameRef.current / 4) % set.length]);
        } else if (idleTimeRef.current > 25) {
          setSprite(SPRITE_SETS.tired[0]);
        } else {
          setSprite(SPRITE_SETS.idle[0]);
        }
        return;
      }

      idleTimeRef.current = 0;

      let dir = "";
      dir += dy / dist > 0.5 ? "N" : "";
      dir += dy / dist < -0.5 ? "S" : "";
      dir += dx / dist > 0.5 ? "W" : "";
      dir += dx / dist < -0.5 ? "E" : "";

      const set = SPRITE_SETS[dir] || SPRITE_SETS.idle;
      setSprite(set[frameRef.current % set.length]);

      const speed = 10;
      nekoRef.current.x -= (dx / dist) * speed;
      nekoRef.current.y -= (dy / dist) * speed;
      setPos({ x: nekoRef.current.x, y: nekoRef.current.y });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className="fixed z-50 pointer-events-none select-none hidden md:block"
      style={{
        left: `${pos.x - 16}px`,
        top: `${pos.y - 16}px`,
        width: "32px",
        height: "32px",
        backgroundImage:
          "url(https://raw.githubusercontent.com/adryd325/oneko.js/main/oneko.gif)",
        backgroundPosition: `${sprite[0] * 32}px ${sprite[1] * 32}px`,
        imageRendering: "pixelated",
      }}
    />
  );
}
