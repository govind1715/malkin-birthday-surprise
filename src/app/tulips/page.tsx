"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { config } from "../../../config";

export default function TulipsPage() {
  const router = useRouter();
  const [showBouquet, setShowBouquet] = useState(false);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 relative z-10 pt-20">
      <AnimatePresence mode="wait">
        {!showBouquet ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -50 }}
            transition={{ duration: 1 }}
            className="flex flex-col items-center max-w-2xl w-full text-center"
          >
            <h1 className="font-cursive text-4xl md:text-5xl text-fairy-cream mb-8 drop-shadow-md">
              I know how much you love them...
            </h1>
            <motion.button
              onClick={() => setShowBouquet(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-green-400 to-emerald-500 text-white font-bold shadow-[0_0_20px_rgba(52,211,153,0.5)] transition-all text-lg"
            >
              Give Bouquet 🌷
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="bouquet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center max-w-2xl w-full text-center"
          >
            <motion.div
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", stiffness: 50, delay: 0.5 }}
              className="relative w-64 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(255,214,228,0.6)] border-4 border-white/50 mb-8"
            >
              <img
                src={config.images.tulips}
                alt="Tulip Bouquet"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://placekitten.com/400/500";
                }}
              />
              {/* Shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/40 to-white/0"
                animate={{ x: ["-100%", "200%"] }}
                transition={{ duration: 2, ease: "easeInOut", delay: 1.5 }}
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="font-cursive text-3xl md:text-5xl text-fairy-pink mb-10 drop-shadow-md"
            >
              A beautiful bouquet for my beautiful Malkin ji ❤️
            </motion.p>

            <motion.button
              onClick={() => router.push("/treasures")}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5, duration: 0.5 }}
              className="px-8 py-4 rounded-full bg-gradient-to-r from-fairy-lavender to-fairy-pink text-fairy-dark font-bold hover:shadow-[0_0_20px_#e6ccff] transition-all duration-300 transform hover:scale-105 text-lg"
            >
              Next Surprise ✨
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
