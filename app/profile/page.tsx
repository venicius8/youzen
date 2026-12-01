"use client";

import { allFeatures } from "@/utils/allFeatures";
import { clearTime, FeatureKey, getResume } from "@/utils/timeTracker";
import { useState, useEffect, useRef } from "react";
import Overlay from "../components/UI/Overlay";
import Button from "../components/UI/Button";

export default function Profile() {
  // Stores total time spent per feature, keyed by the feature's nick (slug).
  const [totalSpentTime, setTotalSpentTime] = useState<Record<string, number>>(
    {},
  );
  // Holds the nick of the feature currently opened in the details dialog.
  const [currentFeature, setCurrentFeature] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Resolve metadata (name, image, description) for the selected feature.
  const currentFeatureObj = allFeatures.find(
    (el) => el.nick === currentFeature,
  );

  // Load the saved time-tracking resume once on mount.
  useEffect(() => {
    setTotalSpentTime(getResume());
  }, []);

  // Converts a total number of seconds into a compact "Xh, Ymin, Zs" string,
  // omitting any unit that is zero.
  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const parts: string[] = [];

    if (hours > 0) parts.push(hours + "h");
    if (minutes > 0) parts.push(minutes + "min");
    if (seconds > 0) parts.push(seconds + "s");

    return parts.join(", ");
  };

  // Trap focus inside dialog
  useEffect(() => {
    if (!currentFeature || !dialogRef.current) return;

    const dialog = dialogRef.current;
    const focusableElements = dialog.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    setTimeout(() => firstFocusable?.focus(), 100);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Tab") {
        if (e.shiftKey) {
          if (document.activeElement === firstFocusable) {
            e.preventDefault();
            lastFocusable.focus();
          }
        } else {
          if (document.activeElement === lastFocusable) {
            e.preventDefault();
            firstFocusable.focus();
          }
        }
      }
      if (e.key === "Escape") {
        setCurrentFeature("");
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [currentFeature]);

  const navigateToFeature = (nick: string) => {
    window.location.href = "/" + nick;
  };

  return (
    <section className="flex flex-col mt-20 mx-4">
      {/* Empty state shown when no activity has been recorded yet. */}
      {Object.entries(totalSpentTime).length === 0 ? (
        <div className="flex flex-col text-center">
          <h1 className="text-4xl my-4 font-bold">Perfil vazio...</h1>
          <p className="text-center mt-10 text-2xl">
            Pareque que não há nenhuma atividade registrada ainda. Clique no
            botão abaixo para começar a usar!
          </p>
          <Button type="primary" url="/explore">
            Ir para página Explorar
          </Button>
        </div>
      ) : (
        <h1 className="text-4xl my-4 font-bold text-center md:text-start">
          Seu perfil
        </h1>
      )}

      {/* One card per tracked feature; clicking it opens the details dialog. */}
      {Object.entries(totalSpentTime).map(([nick, number]) => {
        const feature = allFeatures.find((el) => el.nick === nick);

        return (
          <div
            key={nick}
            role="button"
            tabIndex={0}
            aria-label={`Ver detalhes de ${feature?.featureName}: ${formatTime(number)}`}
            className="flex items-center gap-4 mt-4 cursor-pointer w-full bg-linear-to-br from-blue-200 to-blue-300 rounded md:w-2/5 hover:scale-102 duration-200 focus:outline-none focus:ring-4 focus:ring-blue-500"
            onClick={() => setCurrentFeature(nick)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setCurrentFeature(nick);
              }
            }}
          >
            <div
              className="w-30 aspect-square bg-cover border-r border-white"
              style={{ backgroundImage: `url(${feature?.imageURL})` }}
              role="img"
              aria-label={feature?.featureName}
            ></div>
            <span className="flex flex-col">
              <p className="text-2xl font-bold tracking-wide">
                {feature?.featureName}
              </p>
              <p>{formatTime(number)}</p>
            </span>
          </div>
        );
      })}

      {/* Details modal for the selected feature, with access/back/delete actions. */}
      {currentFeature && (
        <div>
          <dialog
            ref={dialogRef}
            open
            aria-modal="true"
            aria-label={`Detalhes sobre ${currentFeatureObj?.featureName}`}
            className="w-4/5 max-w-md min-h-72 bg-white fixed left-1/2 top-1/2 -translate-1/2 p-6 rounded-xl z-110 flex flex-col justify-between gap-6 focus:outline-none focus:ring-4 focus:ring-blue-500"
          >
            <h1 className="text-3xl">
              Detalhes sobre {currentFeatureObj?.featureName}
            </h1>
            <div>
              <p>{currentFeatureObj?.about}</p>
              <p>
                Tempo gasto no aplicativo:{" "}
                {formatTime(totalSpentTime[currentFeature])}
              </p>
            </div>
            <div className="flex flex-col md:flex-row justify-between gap-2">
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 duration-200 cursor-pointer"
                onClick={() => navigateToFeature(currentFeatureObj?.nick || "")}
              >
                Acessar aplicativo 🡵
              </button>
              <button
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 duration-200 cursor-pointer"
                onClick={() => setCurrentFeature("")}
              >
                Voltar
              </button>
              {/* Clears the stored time for this feature and refreshes the list. */}
              <button
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 duration-200 cursor-pointer"
                onClick={() => {
                  clearTime(currentFeatureObj?.nick as FeatureKey);
                  setTotalSpentTime(getResume());
                  setCurrentFeature("");
                }}
              >
                Deletar tempo
              </button>
            </div>
          </dialog>
          {/* Backdrop overlay: clicking outside the dialog closes it. */}
          <Overlay onClick={() => setCurrentFeature("")} zIndex={100} />
        </div>
      )}
    </section>
  );
}
