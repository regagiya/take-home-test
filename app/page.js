"use client";

import { useState } from "react";

export default function DominoesApp() {
  const defaultData = [
    [6, 1],
    [4, 3],
    [5, 1],
    [3, 4],
    [1, 1],
    [3, 4],
    [1, 2],
  ];

  const [dominoes, setDominoes] = useState(defaultData);
  const [inputNumber, setInputNumber] = useState("");

  /* --------------------------- filter double value -------------------------- */
  const doubleCount = dominoes.filter(([a, b]) => a === b).length;
  /* ------------------------------- sort by ASC ------------------------------ */
  const sortByAsc = () => {
    const sorted = [...dominoes].sort((a, b) => {
      const totalA = a[0] + a[1];
      const totalB = b[0] + b[1];
      return totalA - totalB || a[0] - b[0];
    });
    setDominoes(sorted);
  };
  /* ------------------------------ sort by DESC ------------------------------ */
  const sortByDesc = () => {
    const sorted = [...dominoes].sort((a, b) => {
      const totalA = a[0] + a[1];
      const totalB = b[0] + b[1];
      return totalB - totalA || b[0] - a[0];
    });
    setDominoes(sorted);
  };
  /* -------------------------------- flip card ------------------------------- */
  const flipCards = () => {
    setDominoes(dominoes.map(([a, b]) => [b, a]));
  };
  /* -------------------------- remove duplicate card ------------------------- */
  const removeDuplicates = () => {
    const unique = [];
    dominoes.forEach(([a, b]) => {
      if (
        !unique.some(([x, y]) => (x === a && y === b) || (x === b && y === a))
      ) {
        unique.push([a, b]);
      }
    });
    setDominoes(unique);
  };
  /* ----------------------------- remove by total ---------------------------- */
  const removeByTotal = () => {
    const num = parseInt(inputNumber);
    if (!num) return;
    setDominoes(dominoes.filter(([a, b]) => a + b !== num));
    setInputNumber("");
  };
  /* ------------------------------- reset data ------------------------------- */
  const resetData = () => {
    setDominoes(defaultData);
  };

  return (
    <div className="min-h-screen bg-yellow-400 text-white flex flex-col items-center p-50 gap-6">
      <h1 className="text-4xl text-black underline font-bold">Dominoes</h1>

      <div className="bg-gray-400 p-4 rounded-xl w-full max-w-xl">
        <p className="text-sm text-black opacity-70">Source</p>
        <pre className="bg-gray-500 p-2 rounded-lg text-sm">
          {JSON.stringify(dominoes)}
        </pre>
      </div>

      <div className="bg-gray-400 p-4 rounded-xl w-full max-w-xl">
        <p className="text-sm text-black opacity-70">Double Numbers</p>
        <p className="text-lg text-black font-semibold">{doubleCount}</p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mt-4">
        {dominoes.map(([a, b], i) => (
          <div
            key={i}
            className="bg-linear-to-br from-white/90 to-white/90 rounded-lg w-14 h-20 flex flex-col text-black items-center justify-center text-xl font-bold shadow-md"
          >
            <p>{a}</p>
            <div className="w-8 h-0.5 bg-black my-1"></div>
            <p>{b}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 justify-center mt-6">
        <button
          onClick={sortByAsc}
          className="bg-white/90 text-black px-4 py-2 rounded-lg hover:bg-gray-400"
        >
          Sort (ASC)
        </button>
        <button
          onClick={sortByDesc}
          className="bg-white/90 text-black px-4 py-2 rounded-lg hover:bg-gray-400"
        >
          Sort (DESC)
        </button>
        <button
          onClick={flipCards}
          className="bg-white/90 text-black px-4 py-2 rounded-lg hover:bg-gray-400"
        >
          Flip
        </button>
        <button
          onClick={removeDuplicates}
          className="bg-white/90 text-black px-4 py-2 rounded-lg hover:bg-gray-400"
        >
          Remove Dup
        </button>
        <button
          onClick={resetData}
          className="bg-white/90 text-black px-4 py-2 rounded-lg hover:bg-gray-400"
        >
          Reset
        </button>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <input
          type="number"
          placeholder="Input Number"
          value={inputNumber}
          onChange={(e) => setInputNumber(e.target.value)}
          className="px-10 py-2 rounded-lg bg-gray-400 text-white outline-none"
        />
        <button
          onClick={removeByTotal}
          className="bg-white/90 text-black px-4 py-2 rounded-lg hover:bg-gray-400"
        >
          Remove
        </button>
      </div>
    </div>
  );
}
