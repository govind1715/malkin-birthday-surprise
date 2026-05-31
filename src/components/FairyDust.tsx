"use client";

import { useEffect, useState } from "react";

export default function FairyDust() {
  const [particles, setParticles] = useState<{ id: number; x: number; delay: number; duration: number; size: number }[]>([]);

  useEffect(() => {
    // Generate fewer particles (20 instead of 40) for better performance
    const generateParticles = () => {
      return Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100, // random left percentage
        delay: Math.random() * 5, // 0 to 5s delay
        duration: Math.random() * 5 + 5, // 5 to 10s duration
        size: Math.random() * 3 + 1, // 1px to 4px
      }));
    };
    setParticles(generateParticles());
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full bg-fairy-gold opacity-0"
          style={{
            left: `${p.x}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            boxShadow: `0 0 ${p.size * 2}px #ffd700`,
            animation: `fall ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
