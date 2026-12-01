"use client";

import { useEffect, useRef, useState } from "react";
import Overlay from "../components/UI/Overlay";
import useTimeTracker from "../hooks/useTimeTracker";

// Represents a single user-submitted gratitude entry.
interface GratitudeEntry {
  id: string;
  quote: string;
  date: string;
}

export default function Gratitude() {
  // List of all saved gratitude entries.
  const [entries, setEntries] = useState<GratitudeEntry[]>([]);
  // Ref to the input field for clearing its value after submission.
  const inputRef = useRef<HTMLInputElement>(null);
  // The entry currently being viewed in the details dialog.
  const [currentEntry, setCurrentEntry] = useState<GratitudeEntry | null>();
  // Controls visibility of the details dialog.
  const [isEntryInfoVisible, setIsEntryInfoVisible] = useState(false);
  // Custom hook to track time spent on this page.
  useTimeTracker("gratitude");
  // Ref to the dialog element for focus trapping
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Load saved entries from localStorage on mount.
  useEffect(() => {
    const savedEntries = localStorage.getItem("gratitudeEntries");
    if (savedEntries) {
      try {
        setEntries(JSON.parse(savedEntries));
      } catch (error) {
        console.error("Error: ", error);
        setEntries([]);
      }
    }
  }, []);

  // Persist entries to localStorage whenever the list changes.
  useEffect(() => {
    localStorage.setItem("gratitudeEntries", JSON.stringify(entries));
  }, [entries]);

  // Creates a new entry with the current input value and appends it to the list.
  const addEntry = () => {
    const value = inputRef.current?.value.trim();
    if (!value) return;

    const newEntry: GratitudeEntry = {
      id: crypto.randomUUID(),
      quote: inputRef.current?.value || "",
      date: new Date().toISOString(),
    };

    if (inputRef.current) inputRef.current.value = "";
    setEntries([...entries, newEntry]);
  };

  // Removes an entry by ID and closes the info dialog if it was open.
  const deleteEntry = (idToDelete: string) => {
    setEntries(entries.filter((entry) => entry.id !== idToDelete));
    setIsEntryInfoVisible(false);
  };

  // Sorts entries by date (newest first) for display.
  const sortedEntries = [...entries].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  // Opens the details dialog for a specific entry.
  const handleEntryInfo = (entry: GratitudeEntry) => {
    setCurrentEntry(entry);
    setIsEntryInfoVisible(true);
  };

  // Formats an ISO string into local date and time representations.
  const convertDate = (date: string) => new Date(date).toLocaleDateString();
  const convertTime = (date: string) => new Date(date).toLocaleTimeString();

  // Trap focus inside dialog
  useEffect(() => {
    if (!isEntryInfoVisible || !dialogRef.current) return;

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
        setIsEntryInfoVisible(false);
        setCurrentEntry(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isEntryInfoVisible]);

  return (
    <section className="my-20 flex flex-col items-center">
      {/* Header section with input field and add button. */}
      <div className="w-4/5 h-76 bg-linear-to-br from-white to-gray-200 border-2 border-gray-400 rounded-2xl flex flex-col justify-center">
        <h1 className="text-4xl font-bold text-center">Gratitude</h1>
        <p className="text-center text-xl mt-4 px-4">
          Registre as coisas que você é grato(a) hoje.
        </p>
        <div className="flex flex-row items-center mt-8 gap-4 px-10 h-10 md:h-15">
          <input
            ref={inputRef}
            className="w-full h-full mx-auto block p-4 border-2 border-gray-300 rounded-lg resize-none focus:ring-2 focus:ring-blue-400 duration-300 text-sm md:text-2xl"
            placeholder="Seu agradecimento..."
            defaultValue={"Tenho gratidão por "}
          ></input>
          <button
            className="h-full aspect-square bg-blue-500 text-white rounded-2xl text-3xl font-bold hover:bg-blue-600 duration-300 cursor-pointer"
            onClick={() => addEntry()}
            aria-label="Adicionar agradecimento"
          >
            +
          </button>
        </div>
      </div>

      {/* List of saved entries, sorted by recency. */}
      <div className="w-4/5 min-h-96 mt-10 bg-linear-to-br from-white to-gray-200 border-2 border-gray-400 rounded-2xl">
        {entries.length === 0 ? (
          <p className="text-center text-xl mt-20 px-4">
            Não há nenhum registro ainda... Comece seu primeiro registro de
            gratidão!
          </p>
        ) : (
          <div className="p-4">
            <h2 className="text-2xl mb-6 font-bold md:text-3xl">
              Seus agradecimentos recentes
            </h2>
            {sortedEntries.map((entry) => (
              <div
                className="border border-gray-600 flex flex-row justify-between items-center mb-4 p-2 gap-4 bg-linear-to-br from-gray-100 to-gray-300 rounded-xl shadow-md"
                key={entry.id}
              >
                <p className="border border-gray-400 min-h-12 w-fit min-w-0 text-xl flex items-center bg-white rounded-xl px-4 overflow-hidden">
                  {entry.quote}
                </p>
                {/* Info button to view/delete the entry. */}
                <button
                  className="h-10 aspect-square bg-blue-500 hover:bg-blue-600 cursor-pointer duration-300 rounded-sm text-3xl font-bold text-white"
                  onClick={() => handleEntryInfo(entry)}
                  aria-label={`Ver informações do agradecimento: ${entry.quote}`}
                >
                  i
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Details dialog for viewing or deleting a specific entry. */}
      {isEntryInfoVisible && (
        <>
          <dialog
            ref={dialogRef}
            open
            aria-modal="true"
            aria-label={`Informações sobre: ${currentEntry?.quote}`}
            className="w-4/5 max-w-200 min-h-96 bg-white fixed left-1/2 top-1/2 -translate-1/2 p-6 rounded-xl z-110 flex flex-col justify-between focus:outline-none focus:ring-4 focus:ring-blue-500"
          >
            <h1 className="text-3xl text-center font-bold">
              Informações adicionais
            </h1>
            <div>
              <p className="text-2xl my-8 py-2 border-y overflow-hidden max-h-96">
                {currentEntry!.quote}
              </p>
              <p>Data: {convertDate(currentEntry!.date)}</p>
              <p>Hora: {convertTime(currentEntry!.date)}</p>
            </div>
            <div className="flex flex-row gap-4 mt-6">
              <button
                className="h-15 w-full bg-blue-500 hover:bg-blue-600 cursor-pointer duration-300 rounded-sm text-xl font-bold text-white"
                onClick={() => {
                  setIsEntryInfoVisible(false);
                  setCurrentEntry(null);
                }}
              >
                Voltar
              </button>
              <button
                className="h-15 px-2 bg-red-500 hover:bg-red-600 cursor-pointer duration-300 rounded-sm text-xl font-bold text-white"
                onClick={() => deleteEntry(currentEntry!.id)}
              >
                Deletar
              </button>
            </div>
          </dialog>
          {/* Backdrop overlay to close the dialog. */}
          <Overlay
            onClick={() => {
              setIsEntryInfoVisible(false);
              setCurrentEntry(null);
            }}
            zIndex={100}
          />
        </>
      )}
    </section>
  );
}
