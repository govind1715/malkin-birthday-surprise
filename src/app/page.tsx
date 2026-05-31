"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { config } from "../../config";

export default function SecretEntrance() {
  const [pin, setPin] = useState("");
  const [error, setError] = useState(false);
  const [isUnlocked, setIsUnlocked] = useState(false);
  const router = useRouter();

  const handleKeyPress = (num: string) => {
    if (pin.length < config.password.length) {
      const newPin = pin + num;
      setPin(newPin);
      setError(false);

      if (newPin.length === config.password.length) {
        checkPin(newPin);
      }
    }
  };

  const handleClear = () => {
    setPin("");
    setError(false);
  };

  const checkPin = (currentPin: string) => {
    if (currentPin === config.password) {
      setIsUnlocked(true);
      window.dispatchEvent(new Event("start-music"));

      setTimeout(() => {
        router.push("/wishes");
      }, 5000);
    } else {
      setError(true);
      setTimeout(() => setPin(""), 500); // clear after shake
    }
  };

  const digits = [1, 2, 3, 4, 5, 6, 7, 8, 9, "C", 0, "OK"];

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 relative z-10">
      <AnimatePresence>
        {!isUnlocked ? (
          <motion.div
            key="login"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-center w-full max-w-4xl glass-card rounded-3xl relative overflow-hidden"
          >
            {/* Left Side: Large Cat Image */}
            <div className="w-full md:w-1/2 h-64 md:h-[500px] relative">
              <img
                src={config.images.cat}
                alt="Cute Cat"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://placekitten.com/500/500";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/30 md:to-[#100612]/80 pointer-events-none" />
            </div>

            {/* Right Side: Digital Lock */}
            <div className="w-full md:w-1/2 p-8 flex flex-col items-center">
              <h1 className="font-cursive text-3xl md:text-4xl text-fairy-cream mb-2 text-center drop-shadow-md leading-tight">
                A little surprise is waiting for you ❤️
              </h1>

              <p className="text-fairy-lavender text-sm mb-8 text-center">
                Hint: password is your birth date (bondhu ho tho let me only tell u hehe 0106 it is)
              </p>

              <motion.div
                className="flex gap-4 mb-8"
                animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
                transition={{ duration: 0.4 }}
              >
                {Array.from({ length: config.password.length }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-4 h-4 rounded-full transition-colors duration-300 ${i < pin.length
                      ? error ? "bg-red-400 shadow-[0_0_10px_#f87171]" : "bg-fairy-gold shadow-[0_0_10px_#ffd700]"
                      : "bg-white/20"
                      }`}
                  />
                ))}
              </motion.div>

              <div className="grid grid-cols-3 gap-4 md:gap-6">
                {digits.map((digit, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      if (digit === "C") handleClear();
                      else if (digit === "OK") checkPin(pin);
                      else handleKeyPress(digit.toString());
                    }}
                    className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xl md:text-2xl text-fairy-cream hover:bg-white/20 active:scale-95 transition-all shadow-[0_4px_15px_rgba(0,0,0,0.2)]"
                  >
                    {digit}
                  </button>
                ))}
              </div>

              {error && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-red-400 text-sm mt-6"
                >
                  Incorrect! Try again.
                </motion.p>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="reveal"
            className="fixed inset-0 bg-transparent flex flex-col items-center justify-center z-50 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="absolute inset-0 bg-black/40" />
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1, duration: 1.5 }}
              className="text-center relative z-10 flex flex-col items-center"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, type: "spring", stiffness: 100 }}
                className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-fairy-gold mx-auto mb-8 overflow-hidden shadow-[0_0_30px_#ffd700]"
              >
                <img src={config.images.mainPhoto} alt="Reveal" className="w-full h-full object-cover" onError={(e) => { (e.target as HTMLImageElement).src = "https://placekitten.com/600/600"; }} />
              </motion.div>

              <motion.h1
                className="font-cursive text-6xl md:text-8xl text-fairy-gold mb-4 animate-glow"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 2 }}
              >
                Congratulations ,Today is your day lambu keep smiling always   ✨
              </motion.h1>

              <motion.h2
                className="font-sans text-2xl md:text-3xl text-fairy-pink drop-shadow-lg"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5, duration: 1 }}
              >
                This is another small gift from me to you {config.nickname} ❤️ji
              </motion.h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
