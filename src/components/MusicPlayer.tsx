"use client";

import { useEffect, useRef, useState } from "react";
import { config } from "../../config";
import { FaMusic, FaVolumeMute, FaPlay } from "react-icons/fa";

export default function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [showPlayPrompt, setShowPlayPrompt] = useState(false);

  useEffect(() => {
    const audio = new Audio(config.musicUrl);
    audio.loop = true;
    audioRef.current = audio;

    const handlePlayMusic = () => {
      // Start the music from the 26th second if it hasn't played yet
      if (audio.currentTime < 26) {
        audio.currentTime = 26;
      }
      
      audio.play().then(() => {
        setIsPlaying(true);
        setShowPlayPrompt(false);
      }).catch((e) => {
        console.log("Audio play failed (autoplay blocked):", e);
        setShowPlayPrompt(true); // Browser blocked autoplay, show a prompt
      });
    };

    const handlePauseMusic = () => {
      audio.pause();
      setIsPlaying(false);
    };

    const handleResumeMusic = () => {
      audio.play().then(() => {
        setIsPlaying(true);
      }).catch(e => console.log(e));
    };

    window.addEventListener("start-music", handlePlayMusic);
    window.addEventListener("pause-music", handlePauseMusic);
    window.addEventListener("resume-music", handleResumeMusic);

    return () => {
      window.removeEventListener("start-music", handlePlayMusic);
      window.removeEventListener("pause-music", handlePauseMusic);
      window.removeEventListener("resume-music", handleResumeMusic);
      audio.pause();
      audio.src = "";
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      setIsMuted(!isMuted);
    } else {
      // Start from 26th second if triggered manually for the first time
      if (audioRef.current.currentTime < 26) {
        audioRef.current.currentTime = 26;
      }
      
      audioRef.current.play().then(() => {
        setIsPlaying(true);
        setIsMuted(false);
        setShowPlayPrompt(false);
      });
    }
  };

  if (!isPlaying && !isMuted && !showPlayPrompt) return null; // Don't show until it starts playing or needs prompt

  return (
    <button
      onClick={toggleMusic}
      className={`fixed top-4 right-4 z-[200] glass p-3 rounded-full transition-all duration-300 ${
        showPlayPrompt 
          ? "bg-fairy-gold animate-bounce text-fairy-dark shadow-[0_0_20px_#ffd700]" 
          : "text-fairy-pink hover:text-fairy-gold shadow-[0_0_15px_rgba(255,214,228,0.4)]"
      }`}
      title={showPlayPrompt ? "Click to play background music!" : "Toggle Music"}
    >
      {showPlayPrompt ? <FaPlay size={20} /> : isMuted ? <FaVolumeMute size={20} /> : <FaMusic size={20} />}
    </button>
  );
}
