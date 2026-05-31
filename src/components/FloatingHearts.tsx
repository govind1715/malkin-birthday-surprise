"use client";

import { useEffect, useState } from "react";

export default function FloatingHearts() {
  const [hearts, setHearts] = useState<{ id: number; x: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // Generate fewer hearts periodically
    const interval = setInterval(() => {
      setHearts((prev) => {
        // Keep only max 8 hearts
        if (prev.length > 8) prev.shift();
        return [
          ...prev,
          {
            id: Date.now(),
            x: Math.random() * 100, // random start X percentage
            delay: 0,
            duration: Math.random() * 5 + 5, // 5 to 10 seconds
          },
        ];
      });
    }, 2500); // New heart every 2.5s

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[90] overflow-hidden">
      {hearts.map((h) => (
        <div
          key={h.id}
          className="absolute text-fairy-pink text-2xl drop-shadow-[0_0_8px_rgba(255,214,228,0.6)] opacity-0"
          style={{
            left: `${h.x}%`,
            animation: `rise ${h.duration}s ease-out forwards`,
          }}
        >
          ❤️
        </div>
      ))}
    </div>
  );
}
