"use client";

import { useEffect, useState, useCallback } from "react";
import Phrases from "./Phrases";
import useTimeTracker from "../hooks/useTimeTracker";

export default function Phrase() {
  // The phrase currently displayed to the user.
  const [currentPhrase, setCurrentPhrase] = useState("");
  // Full list of available phrases loaded from the Phrases data module.
  const [allPhrases, setAllPhrases] = useState<string[]>([]);
  // Whether the fade-out animation is running (blocks rapid clicks).
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  // Custom hook to track time spent on this page.

  useTimeTracker("phrases");

  // Load the static phrase list once on mount.
  useEffect(() => {
    setAllPhrases(Phrases);
  }, []);

  // Pick and display a random phrase from the list.
  const nextPhrase = useCallback(() => {
    if (allPhrases.length === 0) return;
    const randomIndex = Math.floor(Math.random() * allPhrases.length);
    setCurrentPhrase(allPhrases[randomIndex]);
  }, [allPhrases]);

  // Fade out the card, then swap in a new phrase once the animation ends.
  const advancePhrase = useCallback(() => {
    if (isAnimating || isPaused) return;
    setIsAnimating(true);
    setTimeout(() => {
      setIsAnimating(false);
      nextPhrase();
    }, 1000);
  }, [isAnimating, isPaused, nextPhrase]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      advancePhrase();
    }
    if (e.key === "p" || e.key === "P") {
      setIsPaused((prev) => !prev);
    }
  };

  return (
    <section
      // Decorative background strips; clicking them triggers the next phrase
      className="h-screen flex flex-row"
      role="region"
      aria-label="Frases motivacionais"
      onClick={advancePhrase}
      onKeyDown={handleKeyDown}
      tabIndex={0}
    >
      {/* Screen-reader-only live region for phrase announcements */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {currentPhrase}
      </div>

      {/* Pause indicator */}
      {isPaused && (
        <div className="fixed top-4 right-4 bg-black/60 text-white px-4 py-2 rounded-lg z-10">
          Pausado — pressione <kbd>P</kbd> para continuar
        </div>
      )}

      <span className="bg-blue-300/10 w-1/4 pointer-events-none" />
      <span className="bg-blue-500/10 w-3/4 pointer-events-none" />
      {/* Centered phrase card; opacity toggles for the fade transition. */}

      <div
        className={`fixed left-1/2 top-1/2 -translate-1/2 text-4xl text-center w-4/5 rounded-2xl bg-white/30 p-4 md:w-1/3 duration-700 ${
          isAnimating ? "opacity-0" : "opacity-100"
        }`}
        // Prevents clicks on the card itself from advancing the phrase.
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => e.stopPropagation()}
        role="status"
        aria-live="polite"
      >
        <p>
          {currentPhrase || (
            <>
              Clique em qualquer lugar ao redor para começar
              <span className="block mt-4 text-base text-gray-600">
                Pressione <kbd>Enter</kbd> ou <kbd>Espaço</kbd> para avançar
                {" • "}Pressione <kbd>P</kbd> para pausar
              </span>
            </>
          )}
        </p>
      </div>
    </section>
  );
}
