"use client";

import { useEffect, useRef, useState } from "react";

export default function AudioContainer({
  src,
  label,
}: {
  src: string;
  label: string;
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [volume, setVolume] = useState(0.6);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize audio element with looping enabled
  useEffect(() => {
    audioRef.current = new Audio(src);
    audioRef.current.loop = true;
    audioRef.current.volume = volume;

    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [src]);

  // Update volume when state changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleAudio();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`${isPlaying ? "Parar" : "Reproduzir"} ${label}`}
      aria-pressed={isPlaying}
      className={`w-3/4 max-w-3xl h-20 bg-linear-to-br rounded-full my-6 flex items-center justify-between px-6 cursor-pointer focus:outline-none focus:ring-4 focus:ring-blue-500 ${
        isPlaying ? "from-cyan-400 to-blue-600" : "from-gray-400 to-gray-600"
      }`}
      style={{ boxShadow: "-2px 5px 10px rgba(0, 0, 0, 0.5)" }}
      onClick={toggleAudio}
      onKeyDown={handleKeyDown}
    >
      <span className="text-white text-4xl">{label}</span>
      {isPlaying && (
        <input
          ref={inputRef}
          className="w-1/2 max-w-80 "
          type="range"
          aria-label={`Volume: ${label}`}
          id={`volume-${label}`}
          min={0}
          max={1}
          step={0.01}
          defaultValue={0.6}
          onChange={(e) => setVolume(Number(e.target.value))}
          onClick={(e) => e.stopPropagation()}
        />
      )}
    </div>
  );
}
