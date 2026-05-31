"use client";

import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FaArrowLeft } from "react-icons/fa";

export default function GoBackButton() {
  const pathname = usePathname();
  const router = useRouter();

  // Don't show back button on first page or finale
  if (pathname === "/" || pathname === "/finale") {
    return null;
  }

  return (
    <div className="fixed top-6 left-6 z-[200] flex gap-3">
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={() => router.back()}
        className="flex items-center gap-2 text-fairy-cream hover:text-fairy-gold transition-colors bg-black/20 backdrop-blur-md px-4 py-2 md:px-5 md:py-2.5 rounded-full border border-white/20 shadow-lg active:scale-95"
      >
        <FaArrowLeft size={14} />
        <span className="font-sans text-xs md:text-sm font-medium">Back</span>
      </motion.button>
      
      <motion.button
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        onClick={() => router.push("/")}
        className="flex items-center justify-center text-fairy-cream hover:text-fairy-gold transition-colors bg-black/20 backdrop-blur-md w-9 h-9 md:w-10 md:h-10 rounded-full border border-white/20 shadow-lg active:scale-95"
        title="Go to Home"
      >
        <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 512 512" height="16" width="16" xmlns="http://www.w3.org/2000/svg"><path d="M256 32L16 230.13l22.42 26.68L256 74.22l217.58 182.59 22.42-26.68z"></path><path d="M416 256v224H272V336h-32v144H96V256H64v224a32 32 0 0 0 32 32h144V368h32v144h144a32 32 0 0 0 32-32V256h-32z"></path></svg>
      </motion.button>
    </div>
  );
}
