"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { config } from "../../../config";

export default function WishesPage() {
  const router = useRouter();

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 relative z-10 pt-20">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center max-w-2xl w-full text-center"
      >
        <motion.div 
          className="relative w-64 h-64 md:w-80 md:h-80 rounded-full p-2 bg-gradient-to-tr from-fairy-gold via-fairy-pink to-fairy-lavender shadow-[0_0_30px_#ffd6e4] mb-8"
          animate={{ rotate: [0, 2, -2, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          <div className="w-full h-full rounded-full overflow-hidden border-4 border-fairy-dark relative bg-zinc-800">
            <img
              src={config.images.secondPhoto}
              alt="Second Photo"
              className="w-full h-full object-cover"
              onError={(e) => {
                (e.target as HTMLImageElement).src = "https://placekitten.com/400/400";
              }}
            />
          </div>
        </motion.div>

        <motion.h1 
          className="font-cursive text-4xl md:text-5xl text-fairy-cream mb-4 drop-shadow-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Wishing You A Very Happy Birthday, {config.nickname} ❤️
        </motion.h1>

        <motion.p 
          className="font-sans text-lg md:text-xl text-fairy-lavender mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
        >
          Today is all about celebrating the most special person in my world.
        </motion.p>

        <motion.button
          onClick={() => router.push("/magic")}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="px-8 py-4 rounded-full bg-fairy-pink text-fairy-dark font-bold hover:shadow-[0_0_20px_#ffd6e4] transition-all duration-300 transform hover:scale-105 text-lg flex items-center gap-2"
        >
          Open Your Gift 🎁
        </motion.button>
      </motion.div>
    </main>
  );
}
