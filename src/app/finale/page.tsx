"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { config } from "../../../config";

export default function FinalePage() {
  const [showMessages, setShowMessages] = useState(false);

  useEffect(() => {
    // Fireworks Show
    const duration = 10 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      
      // Heart shapes / custom colors
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
        colors: ['#ffd6e4', '#e6ccff', '#ffd700', '#ffffff']
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
        colors: ['#ffd6e4', '#e6ccff', '#ffd700', '#ffffff']
      });
    }, 250);

    // Show messages after a few seconds of fireworks
    setTimeout(() => {
      setShowMessages(true);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 relative z-10 overflow-hidden pb-32">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="text-center z-10 mb-16"
      >
        <h1 className="font-cursive text-5xl md:text-7xl text-fairy-gold drop-shadow-[0_0_20px_#ffd700] mb-4">
          Happy {config.age}th Birthday {config.herName} ❤️
        </h1>
        <h2 className="font-sans text-2xl md:text-3xl text-fairy-pink drop-shadow-md tracking-widest uppercase">
          My Forever {config.nickname}
        </h2>
      </motion.div>

      <AnimatePresence>
        {showMessages && (
          <motion.div 
            className="flex flex-col items-center space-y-8 z-10 text-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="font-sans text-xl md:text-2xl text-fairy-cream"
            >
              Thank you for taking this magical journey with me ❤️
            </motion.p>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 2.5 }}
              className="font-sans text-xl md:text-2xl text-fairy-lavender"
            >
              May all your wishes come true.
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Signature */}
      <motion.div
        className="absolute bottom-10 flex flex-col items-center z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 10 }}
      >
        <p className="font-sans text-sm text-fairy-cream/70 mb-2">
          Made with love, just for you ❤️
        </p>
        <p className="font-cursive text-3xl text-fairy-gold animate-pulse-slow">
          — Yours
        </p>
      </motion.div>
    </main>
  );
}
