"use client";

import { useEffect, useState } from "react";

const MAX_CHARS = 200;
const STORAGE_KEY = "heartbridge-thoughts";

export default function Home() {
  const [thought, setThought] = useState("");
  const [savedThoughts, setSavedThoughts] = useState<string[]>([]);

  useEffect(() => {
    const storedThoughts = localStorage.getItem(STORAGE_KEY);

    if (storedThoughts) {
      setSavedThoughts(JSON.parse(storedThoughts));
    }
  }, []);

  const trimmedThought = thought.trim();
  const isTooLong = thought.length > MAX_CHARS;
  const canSave = trimmedThought.length > 0 && !isTooLong;

  function handleSave() {
    if (!canSave) return;

    const updatedThoughts = [trimmedThought, ...savedThoughts];
    setSavedThoughts(updatedThoughts);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedThoughts));
    setThought("");
  }

  return (
    <main className="min-h-screen p-4 flex flex-col items-center">
      <div className="w-full max-w-md pt-10">
        <h1 className="text-2xl font-bold mb-4">HeartBridge</h1>

        <textarea
          value={thought}
          onChange={(e) => setThought(e.target.value)}
          placeholder="Write your thought..."
          className="w-full p-3 border rounded mb-2 min-h-32"
        />

        <div className="mb-4 flex items-center justify-between text-sm">
          <span className={isTooLong ? "text-red-600" : "text-gray-500"}>
            {thought.length}/{MAX_CHARS}
          </span>

          {isTooLong ? (
            <span className="text-red-600">Too long. Shorten your thought.</span>
          ) : null}
        </div>

        <button
          onClick={handleSave}
          disabled={!canSave}
          className="bg-black text-white px-4 py-2 rounded mb-6 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Save
        </button>

        <div>
          <h2 className="text-lg font-semibold mb-3">Saved thoughts</h2>

          {savedThoughts.length === 0 ? (
            <p className="text-sm text-gray-500">No thoughts saved yet.</p>
          ) : (
            <ul className="space-y-3">
              {savedThoughts.map((item, index) => (
                <li key={index} className="border rounded p-3">
                  {item}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}