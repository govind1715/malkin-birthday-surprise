"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import { config } from "../../../config";
import { FaCamera, FaEnvelope, FaGift, FaTimes, FaMusic } from "react-icons/fa";
import Image from "next/image";

export default function TreasuresPage() {
  const router = useRouter();
  
  const [opened, setOpened] = useState({
    camera: false,
    letter: false,
    mystery: false,
  });

  const [activeModal, setActiveModal] = useState<"camera" | "letter" | "mystery" | null>(null);
  
  // Letter state
  const [letterPage, setLetterPage] = useState(0);

  // Check for finale
  useEffect(() => {
    if (opened.camera && opened.letter && opened.mystery && !activeModal) {
      const timer = setTimeout(() => {
        router.push("/finale");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [opened, activeModal, router]);

  const openModal = (type: "camera" | "letter" | "mystery") => {
    setActiveModal(type);
    setOpened(prev => ({ ...prev, [type]: true }));
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  const letterPages = [
    { image: config.images.letterPhotos[0], text: "Every moment with you becomes a beautiful memory that I cherish forever." },
    { image: config.images.letterPhotos[1], text: "Your smile has the magical power to make even my darkest days brighter." },
    { image: config.images.letterPhotos[2], text: "Thank you for being the most beautiful chapter of my life." },
    { image: config.images.letterPhotos[3], text: `My Dearest ${config.nickname},\n\nHappy 20th Birthday ❤️\n\nYou make ordinary days feel magical and every moment worth remembering.\n\nThank you for your love, your laughter, your kindness, and for simply being you.\n\nMay this year bring you happiness, success, beautiful memories, and everything your heart desires.\n\nYou will always be one of the most precious people in my life.\n\nWith all my love ❤️` }
  ];

  return (
    <main className="flex min-h-screen flex-col items-center p-4 relative z-10 pt-24 pb-20">
      <motion.h1 
        className="font-cursive text-4xl md:text-5xl text-fairy-cream mb-12 drop-shadow-md text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        Choose Your Surprise ❤️
      </motion.h1>

      <div className="flex flex-col md:flex-row gap-8 items-center justify-center w-full max-w-4xl">
        {/* Card 1: Camera */}
        <motion.div 
          className="glass-card w-64 h-80 rounded-2xl flex flex-col items-center justify-center p-6 cursor-pointer group hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
          whileHover={{ y: -10 }}
          onClick={() => openModal("camera")}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          {opened.camera && <div className="absolute top-2 right-2 text-green-400 text-xl">✓</div>}
          <div className="text-fairy-gold text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
            <FaCamera />
          </div>
          <h2 className="font-cursive text-3xl text-fairy-cream text-center group-hover:text-fairy-pink transition-colors">Memory Lane</h2>
        </motion.div>

        {/* Card 2: Letter */}
        <motion.div 
          className="glass-card w-64 h-80 rounded-2xl flex flex-col items-center justify-center p-6 cursor-pointer group hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
          whileHover={{ y: -10 }}
          onClick={() => openModal("letter")}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          {opened.letter && <div className="absolute top-2 right-2 text-green-400 text-xl">✓</div>}
          <div className="text-fairy-pink text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
            <FaEnvelope />
          </div>
          <h2 className="font-cursive text-3xl text-fairy-cream text-center group-hover:text-fairy-pink transition-colors">Letter From My Heart</h2>
        </motion.div>

        {/* Card 3: Mystery */}
        <motion.div 
          className="glass-card w-64 h-80 rounded-2xl flex flex-col items-center justify-center p-6 cursor-pointer group hover:bg-white/10 transition-all duration-300 relative overflow-hidden"
          whileHover={{ y: -10 }}
          onClick={() => openModal("mystery")}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          {opened.mystery && <div className="absolute top-2 right-2 text-green-400 text-xl">✓</div>}
          <div className="text-fairy-lavender text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
            <FaGift />
          </div>
          <h2 className="font-cursive text-3xl text-fairy-cream text-center group-hover:text-fairy-pink transition-colors">Mystery Surprise</h2>
        </motion.div>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {activeModal && (
          <motion.div 
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[250] flex items-center justify-center p-4 overflow-y-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button 
              onClick={closeModal}
              className="absolute top-6 right-6 text-white/50 hover:text-white text-3xl z-50 transition-colors"
            >
              <FaTimes />
            </button>

            {/* Camera Modal - Magazine Gallery */}
            {activeModal === "camera" && (
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                className="w-full max-w-4xl bg-zinc-950 rounded-sm p-6 md:p-12 shadow-[0_0_50px_rgba(0,0,0,0.8)] my-auto flex flex-col items-center overflow-hidden border-8 border-zinc-900"
              >
                {/* Magazine Header */}
                <div className="w-full text-center border-b-2 border-white/10 pb-6 mb-8">
                  <h2 className="font-serif text-5xl md:text-7xl font-light tracking-widest text-zinc-100 uppercase">
                    Malkin
                  </h2>
                  <p className="font-sans text-sm tracking-[0.3em] text-zinc-400 uppercase mt-4">
                    The Memory Lane Edition • Vol. 1
                  </p>
                </div>

                {/* Magazine Layout Grid */}
                <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 mb-12">
                  
                  {/* Featured Image (Cover Story) */}
                  {config.images.collage[0] && (
                    <div className="col-span-1 md:col-span-12 relative h-96 md:h-[600px] group overflow-hidden bg-zinc-900">
                      <img src={config.images.collage[0]} alt="Featured" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                      <div className="absolute bottom-6 left-6 right-6">
                        <h3 className="font-serif text-3xl md:text-5xl text-white drop-shadow-lg">A Beautiful Soul</h3>
                      </div>
                    </div>
                  )}

                  {/* Two column split */}
                  <div className="col-span-1 md:col-span-6 h-64 md:h-96 relative bg-zinc-900 group overflow-hidden">
                    {config.images.collage[1] && <img src={config.images.collage[1]} alt="Memory" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />}
                  </div>
                  <div className="col-span-1 md:col-span-6 h-64 md:h-96 flex flex-col justify-center px-8 bg-zinc-900">
                    <p className="font-serif text-xl italic text-zinc-300 leading-relaxed text-center">
                      "Every picture tells a story of the times we've shared. A collection of perfect little moments."
                    </p>
                  </div>

                  {/* Masonry-style lower section */}
                  {config.images.collage.slice(2, 6).map((img, i) => (
                    <div key={i} className={`col-span-1 ${i % 3 === 0 ? "md:col-span-8" : "md:col-span-4"} h-64 md:h-80 relative group overflow-hidden bg-zinc-900`}>
                      <img src={img} alt={`Memory ${i+2}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    </div>
                  ))}
                  
                </div>
                
                <button 
                  onClick={closeModal}
                  className="px-10 py-3 border border-zinc-100 text-zinc-100 font-sans tracking-widest uppercase hover:bg-zinc-100 hover:text-zinc-950 transition-colors"
                >
                  Close Magazine
                </button>
              </motion.div>
            )}

            {/* Letter Modal - Storybook */}
            {activeModal === "letter" && (
              <motion.div 
                initial={{ rotateY: 90, opacity: 0 }}
                animate={{ rotateY: 0, opacity: 1 }}
                exit={{ rotateY: -90, opacity: 0 }}
                className="w-full max-w-2xl bg-[#fdf6e3] rounded-r-3xl rounded-l-md p-8 md:p-12 shadow-[inset_0_0_50px_rgba(0,0,0,0.1),_0_20px_50px_rgba(0,0,0,0.5)] border-l-8 border-[#d4a373] relative overflow-hidden"
                style={{ perspective: "1000px" }}
              >
                {/* Floral corner decorations */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-fairy-gold/30 rounded-tl-xl m-4" />
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-fairy-gold/30 rounded-br-xl m-4" />

                <AnimatePresence mode="wait">
                  <motion.div
                    key={letterPage}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center text-center min-h-[60vh] justify-center"
                  >
                    {letterPages[letterPage].image && (
                      <div className="w-full max-w-sm h-64 mb-8 rounded-lg overflow-hidden border-4 border-white shadow-lg rotate-[-2deg] relative bg-zinc-200">
                        <Image 
                          src={letterPages[letterPage].image} 
                          alt="Memory"
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 400px"
                          priority
                        />
                      </div>
                    )}
                    <p className="font-cursive text-2xl md:text-3xl text-zinc-800 leading-relaxed whitespace-pre-wrap px-4">
                      {letterPages[letterPage].text}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex justify-between mt-8 relative z-10">
                  <button 
                    onClick={() => setLetterPage(p => Math.max(0, p - 1))}
                    disabled={letterPage === 0}
                    className="px-4 py-2 text-[#d4a373] disabled:opacity-30 hover:bg-[#d4a373]/10 rounded-full transition-colors font-sans"
                  >
                    Previous Page
                  </button>
                  <span className="text-[#d4a373] font-sans flex items-center">
                    {letterPage + 1} / {letterPages.length}
                  </span>
                  <button 
                    onClick={() => {
                      if (letterPage === letterPages.length - 1) {
                        closeModal();
                      } else {
                        setLetterPage(p => Math.min(letterPages.length - 1, p + 1));
                      }
                    }}
                    className="px-4 py-2 text-[#d4a373] hover:bg-[#d4a373]/10 rounded-full transition-colors font-sans"
                  >
                    {letterPage === letterPages.length - 1 ? "Close Book" : "Next Page"}
                  </button>
                </div>
              </motion.div>
            )}

            {/* Mystery Modal - Treasure Chest */}
            {activeModal === "mystery" && (
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.5, opacity: 0 }}
                className="flex flex-col items-center justify-center text-center"
              >
                <motion.div 
                  className="text-[120px] mb-8 relative"
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <div className="absolute inset-0 bg-fairy-gold rounded-full blur-3xl opacity-50 animate-pulse-slow" />
                  🎁
                </motion.div>
                
                <h2 className="font-cursive text-4xl text-fairy-gold mb-6 drop-shadow-md">
                  This song always reminds me of you ❤️
                </h2>
                
                <a
                  href={config.mysterySongUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeModal}
                  className="px-8 py-4 rounded-full bg-gradient-to-r from-fairy-gold to-yellow-400 text-fairy-dark font-bold hover:shadow-[0_0_30px_#ffd700] transition-all duration-300 transform hover:scale-110 text-xl flex items-center gap-3"
                >
                  <FaMusic /> Play Your Song
                </a>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
