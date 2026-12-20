"use client";

import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function ConfettiCelebration() {
  const [size, setSize] = useState(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    function updateSize() {
      setSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    }

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  if (!active || !size) {
    return null;
  }

  return (
    <Confetti
      width={size.width}
      height={size.height}
      recycle={false}
      numberOfPieces={250}
      onConfettiComplete={() => setActive(false)}
      style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 10 }}
    />
  );
}
