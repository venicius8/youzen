"use client";

import { useState, useEffect, useRef } from "react";
import useTimeTracker from "../hooks/useTimeTracker";

export default function Breathing() {
  // Current scale of the breathing circle (0.5 = resting, 1.2 = fully expanded).
  const [scale, setScale] = useState(0.5);
  // Text label indicating the current phase of the breathing cycle.
  const [phase, setPhase] = useState<
    "Inspire" | "Segure" | "Expire" | "Quando quiser..."
  >("Quando quiser...");
  // Whether the breathing animation is actively running.
  const [isRunning, setIsRunning] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  // Custom hook to track time spent on this page.
  useTimeTracker("breathing");

  // Configurable durations (in ms) for each phase of the cycle.
  const [inhale, setInhale] = useState(3000);
  const [holdInhale, setHoldInhale] = useState(4000);
  const [exhale, setExhale] = useState(6000);
  const [holdExhale, setHoldExhale] = useState(2000);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = () => setPrefersReducedMotion(mediaQuery.matches);

    updatePreference();
    mediaQuery.addEventListener("change", updatePreference);

    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  // requestAnimationFrame ID for smooth scaling animation.
  const animationRef = useRef<number>(0);
  // Timestamp when the current animation started.
  const startTimeRef = useRef<number>(0);

  // Easing function: produces smooth acceleration/deceleration over t ∈ [0, 1].
  const easeInOut = (t: number) => {
    return -(Math.cos(Math.PI * t) - 1) / 2;
  };

  // Main animation loop: drives the circle's scale and phase label based on elapsed time.
  useEffect(() => {
    if (!isRunning) {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
      return;
    }

    const animate = (timestamp: number) => {
      // Record the start timestamp on the first frame.
      if (!startTimeRef.current) {
        startTimeRef.current = timestamp;
      }

      // Calculate position within the repeating full cycle.
      const totalCycle = inhale + holdInhale + exhale + holdExhale;
      const cycleTime = (timestamp - startTimeRef.current) % totalCycle;

      let currentScale = 0.5;
      let currentPhase: typeof phase = "Inspire";

      // Determine which phase we're in and compute the corresponding scale.
      if (cycleTime < inhale) {
        const progress = cycleTime / inhale;
        currentScale = 0.5 + 0.7 * easeInOut(progress);
        currentPhase = "Inspire";
      } else if (cycleTime < inhale + holdInhale) {
        currentScale = 1.2;
        currentPhase = "Segure";
      } else if (cycleTime < inhale + holdInhale + exhale) {
        const progress = (cycleTime - inhale - holdInhale) / exhale;
        currentScale = 1.2 - 0.7 * easeInOut(progress);
        currentPhase = "Expire";
      } else {
        currentScale = 0.5;
        currentPhase = "Segure";
      }

      if (!prefersReducedMotion) setScale(currentScale);
      setPhase(currentPhase);

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isRunning, inhale, holdInhale, exhale, holdExhale, prefersReducedMotion]);

  // Resets the animation state back to its initial idle condition.
  const reset = () => {
    startTimeRef.current = 0;
    setScale(0.5);
    setPhase("Quando quiser...");
  };

  return (
    <main
      aria-labelledby="breathing-title"
      className="flex flex-col justify-between py-12 px-4 h-screen"
    >
      <h1 id="breathing-title" className="sr-only">
        Exercício de respiração
      </h1>
      {/* Animated breathing circle centered vertically */}
      <div className="flex-1 flex items-center justify-center">
        <div
          className="bg-linear-to-br from-cyan-400 to-blue-600 rounded-full shadow-2xl transition-all duration-100 motion-reduce:transition-none"
          aria-hidden="true"
          style={{
            width: "300px",
            height: "300px",
            transform: `scale(${prefersReducedMotion ? 0.85 : scale})`,
            boxShadow: `0 20px 40px rgba(0, 0, 0, 0.4)`,
          }}
        />
      </div>

      {/* Phase instruction text with pulse effect during active use */}
      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className={`text-4xl font-light text-cyan-700 text-center mb-10 ${
          isRunning && !prefersReducedMotion && "animate-pulse"
        }`}
      >
        {isRunning ? phase : "Quando quiser..."}
      </p>

      {/* Control panel: sliders for timing settings and play/pause/reset buttons */}
      <div className="bg-white/50 backdrop-blur-xl rounded-xl p-4 shadow-xl max-w-2xl mx-auto space-y-4">
        <div className="grid md:grid-cols-4 grid-cols-2 gap-4 text-sm">
          {/* Duration sliders disabled while animation is running */}
          <div>
            <label htmlFor="inhale-duration" className="block text-gray-600">
              Inspire
            </label>
            <input
              id="inhale-duration"
              type="range"
              min="1000"
              max="15000"
              step="500"
              value={inhale}
              aria-valuetext={`${(inhale / 1000).toFixed(1)} segundos`}
              onChange={(e) => setInhale(Number(e.target.value))}
              className="w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              disabled={isRunning}
            />
            <output htmlFor="inhale-duration" className="text-xs text-gray-600">
              {(inhale / 1000).toFixed(1)}s
            </output>
          </div>
          <div>
            <label
              htmlFor="hold-inhale-duration"
              className="block text-gray-600"
            >
              Segure após inspirar
            </label>
            <input
              id="hold-inhale-duration"
              type="range"
              min="0"
              max="15000"
              step="500"
              value={holdInhale}
              aria-valuetext={`${(holdInhale / 1000).toFixed(1)} segundos`}
              onChange={(e) => setHoldInhale(Number(e.target.value))}
              className="w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              disabled={isRunning}
            />
            <output
              htmlFor="hold-inhale-duration"
              className="text-xs text-gray-600"
            >
              {(holdInhale / 1000).toFixed(1)}s
            </output>
          </div>
          <div>
            <label htmlFor="exhale-duration" className="block text-gray-600">
              Expire
            </label>
            <input
              id="exhale-duration"
              type="range"
              min="1000"
              max="15000"
              step="500"
              value={exhale}
              aria-valuetext={`${(exhale / 1000).toFixed(1)} segundos`}
              onChange={(e) => setExhale(Number(e.target.value))}
              className="w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              disabled={isRunning}
            />
            <output htmlFor="exhale-duration" className="text-xs text-gray-600">
              {(exhale / 1000).toFixed(1)}s
            </output>
          </div>
          <div>
            <label
              htmlFor="hold-exhale-duration"
              className="block text-gray-600"
            >
              Segure após expirar
            </label>
            <input
              id="hold-exhale-duration"
              type="range"
              min="0"
              max="15000"
              step="500"
              value={holdExhale}
              aria-valuetext={`${(holdExhale / 1000).toFixed(1)} segundos`}
              onChange={(e) => setHoldExhale(Number(e.target.value))}
              className="w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              disabled={isRunning}
            />
            <output
              htmlFor="hold-exhale-duration"
              className="text-xs text-gray-600"
            >
              {(holdExhale / 1000).toFixed(1)}s
            </output>
          </div>
        </div>

        {/* Start/Pause toggle and Reset button */}
        <div className="flex gap-3 justify-center duration-300">
          <button
            type="button"
            onClick={() => setIsRunning(!isRunning)}
            className={`px-6 py-2 text-white rounded-full transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700 ${
              isRunning
                ? "bg-red-700 hover:bg-red-800"
                : "bg-green-700 hover:bg-green-800"
            }`}
          >
            {isRunning ? "Pausar respiração" : "Iniciar respiração"}
          </button>
          {!isRunning && (
            <button
              type="button"
              onClick={reset}
              className="text-white px-6 py-2 rounded-full bg-gray-600 hover:bg-gray-700 transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              Reiniciar exercício
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
