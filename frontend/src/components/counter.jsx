'use client';

import { useState } from "react";

export default function Counter() {
  const [counter, setCounter] = useState(0);

  const increase = () => setCounter(counter + 1);
  const decrease = () => setCounter(counter - 1);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4 bg-gray-100">
      <p className="text-2xl font-semibold">Counter: {counter}</p>
      <div className="flex gap-4">
        <button
          onClick={increase}
          className="px-6 py-3 text-white bg-green-600 rounded-2xl hover:bg-green-700 transition"
        >
          +
        </button>
        <button
          onClick={decrease}
          className="px-6 py-3 text-white bg-red-600 rounded-2xl hover:bg-red-700 transition"
        >
          -
        </button>
      </div>
    </div>
  );
}