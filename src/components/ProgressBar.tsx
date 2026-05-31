"use client";

import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

export default function ProgressBar() {
  const pathname = usePathname();

  const getProgress = () => {
    switch (pathname) {
      case "/": return 1;
      case "/wishes": return 2;
      case "/magic": return 3;
      case "/surprise": return 4;
      case "/tulips": return 5;
      case "/treasures": return 6;
      default: return 0;
    }
  };

  const step = getProgress();

  if (step === 0) return null; // Hide on unknown pages or finale

  return (
    <div className="fixed top-0 left-0 w-full z-[150] px-4 py-4 pointer-events-none flex flex-col items-center">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-fairy-gold font-cursive text-xl md:text-2xl mb-2 drop-shadow-[0_0_5px_#ffd700]"
      >
        ✨ Magical Journey ✨
      </motion.div>
      <div className="w-full max-w-md h-2 bg-fairy-dark/50 rounded-full overflow-hidden border border-fairy-gold/30">
        <motion.div
          className="h-full bg-gradient-to-r from-fairy-pink via-fairy-gold to-fairy-pink bg-[length:200%_100%] animate-pulse-slow shadow-[0_0_10px_#ffd700]"
          initial={{ width: 0 }}
          animate={{ width: `${(step / 6) * 100}%` }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
      </div>
      <div className="text-fairy-cream text-xs mt-1 font-sans">
        {step} / 6
      </div>
    </div>
  );
}
