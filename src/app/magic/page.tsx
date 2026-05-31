"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { config } from "../../../config";

export default function MagicPage() {
  const router = useRouter();
  const [blown, setBlown] = useState(false);
  const [starFlown, setStarFlown] = useState(false);

  const handleBlowCandles = () => {
    setBlown(true);
    
    // Star flies after a short delay
    setTimeout(() => {
      setStarFlown(true);
      
      // Navigate to next page after animation
      setTimeout(() => {
        router.push("/surprise");
      }, 3000);
    }, 1500);
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 relative z-10 pt-20 overflow-hidden">
      <AnimatePresence>
        {!starFlown ? (
          <motion.div
            key="cake"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center z-20"
          >
            <h1 className="font-cursive text-5xl text-fairy-pink mb-10 drop-shadow-lg text-center">
              Happy Birthday ❤️
            </h1>

            {/* Simple CSS Cake */}
            <div className="relative w-64 h-48 flex flex-col items-center justify-end mb-8 mt-10">
              {/* Candles */}
              <div className="flex gap-8 absolute -top-8 z-20">
                {/* Number 2 */}
                <div className="relative flex flex-col items-center">
                  {!blown && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 0.5, repeat: Infinity }}
                      className="w-4 h-8 bg-orange-400 rounded-full blur-[2px] mb-1 drop-shadow-[0_0_10px_#ff9900]"
                    />
                  )}
                  <div className="text-5xl font-bold text-fairy-gold drop-shadow-md">2</div>
                </div>
                {/* Number 0 */}
                <div className="relative flex flex-col items-center">
                  {!blown && (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
                      className="w-4 h-8 bg-orange-400 rounded-full blur-[2px] mb-1 drop-shadow-[0_0_10px_#ff9900]"
                    />
                  )}
                  <div className="text-5xl font-bold text-fairy-gold drop-shadow-md">0</div>
                </div>
              </div>

              {/* Cake body */}
              <div className="w-48 h-16 bg-pink-300 rounded-t-lg border-4 border-pink-400 relative z-10" />
              <div className="w-56 h-20 bg-pink-400 rounded-lg border-4 border-pink-500 relative z-10" />
              {/* Plate */}
              <div className="w-64 h-4 bg-gray-200 rounded-full mt-2" />
              
              {/* Sparkles when blown */}
              {blown && (
                <motion.div
                  initial={{ opacity: 1, scale: 0 }}
                  animate={{ opacity: 0, scale: 3 }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0 bg-fairy-gold rounded-full mix-blend-screen blur-xl pointer-events-none"
                />
              )}
            </div>

            <p className="font-sans text-xl text-fairy-cream mb-8">
              Close your eyes and make a wish.
            </p>

            {!blown && (
              <button
                onClick={handleBlowCandles}
                className="px-8 py-4 rounded-full bg-fairy-gold text-fairy-dark font-bold hover:shadow-[0_0_20px_#ffd700] transition-all duration-300 text-lg"
              >
                Blow The Candles ✨
              </button>
            )}
          </motion.div>
        ) : (
          <motion.div
            key="magic-door"
            className="fixed inset-0 z-50 flex items-center justify-center bg-fairy-dark"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Flying Star */}
            <motion.div
              initial={{ x: "-50vw", y: "20vh", scale: 0 }}
              animate={{ x: "0vw", y: "0vh", scale: [1, 2, 0] }}
              transition={{ duration: 2, ease: "easeInOut" }}
              className="absolute text-5xl text-fairy-gold drop-shadow-[0_0_20px_#ffd700] z-50"
            >
              ⭐
            </motion.div>

            {/* Glowing Door Opening */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: [0, 1, 1], scale: [0.8, 1, 1.5] }}
              transition={{ duration: 2.5, delay: 0.5 }}
              className="w-40 h-64 border-4 border-fairy-gold rounded-t-full shadow-[0_0_50px_#ffd700] bg-white flex items-center justify-center overflow-hidden"
            >
               <div className="w-full h-full bg-gradient-to-t from-fairy-gold to-white opacity-80" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
