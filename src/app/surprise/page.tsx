"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { FaPlay, FaPause } from "react-icons/fa";
import { config } from "../../../config";

export default function SurprisePage() {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const togglePlay = () => {
    if (!audioRef.current) {
      audioRef.current = new Audio(config.voiceRecordingUrl);
      audioRef.current.onended = () => {
        setIsPlaying(false);
        window.dispatchEvent(new Event("resume-music"));
      };
    }

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      window.dispatchEvent(new Event("resume-music"));
    } else {
      window.dispatchEvent(new Event("pause-music"));
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch((e) => {
        console.error("Voice recording playback failed:", e);
        alert("Oops! The voice recording couldn't be played. Please make sure you have added your audio file as 'VOICE_RECORDING.m4a' in the public/music folder.");
        setIsPlaying(false);
        window.dispatchEvent(new Event("resume-music"));
      });
    }
  };

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 relative z-10 pt-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center max-w-2xl w-full text-center"
      >
        <motion.p
          className="font-cursive text-3xl md:text-5xl text-fairy-cream mb-12 drop-shadow-md leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          if you get angry this is how i will console and convince you, Hamesha manna lunga hehe, ill never let you sleep with heavy heart nd hurt you . ❤️
        </motion.p>

        <motion.div
          className="glass-card p-8 rounded-3xl flex flex-col items-center justify-center mb-16 shadow-[0_0_30px_rgba(230,204,255,0.3)]"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
        >
          <div className="w-24 h-24 bg-gradient-to-tr from-fairy-lavender to-fairy-pink rounded-full flex items-center justify-center shadow-[0_0_20px_#e6ccff] mb-6">
            <button
              onClick={togglePlay}
              className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-3xl text-fairy-dark hover:scale-105 transition-transform"
            >
              {isPlaying ? <FaPause /> : <FaPlay className="ml-2" />}
            </button>
          </div>

          {isPlaying && (
            <motion.div
              className="flex items-end justify-center gap-1 h-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((val, i) => (
                <motion.div
                  key={i}
                  className="w-1.5 bg-fairy-pink rounded-full"
                  animate={{ height: ["20%", "100%", "20%"] }}
                  transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.1 }}
                />
              ))}
            </motion.div>
          )}
          {!isPlaying && <p className="text-fairy-cream font-sans mt-2">Tap to listen</p>}
        </motion.div>

        <motion.button
          onClick={() => router.push("/tulips")}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.5 }}
          className="px-8 py-4 rounded-full bg-gradient-to-r from-fairy-lavender to-fairy-pink text-fairy-dark font-bold hover:shadow-[0_0_20px_#e6ccff] transition-all duration-300 transform hover:scale-105 text-lg"
        >
          See What's Inside For You ✨
        </motion.button>
      </motion.div>
    </main>
  );
}
