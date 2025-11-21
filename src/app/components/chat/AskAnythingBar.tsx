// src/components/AskAnythingBar.tsx
'use client';

import { useState, FormEvent } from 'react';
import { FaArrowUp } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";

type AskAnythingBarProps = {
  placeholder?: string;
  onSubmit?: (value: string) => void;
  isThinking?: boolean;        // true mientras esperas respuesta del backend
  onStop?: () => void;         // callback para detener la respuesta
};

export default function AskAnythingBar({
  placeholder = 'Pregunta lo que quieras',
  onSubmit,
  isThinking = false,
  onStop,
}: AskAnythingBarProps) {
  const [value, setValue] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!value.trim() || isThinking) return;
    onSubmit?.(value.trim());
    setValue('');
  };

  const hasText = value.trim().length > 0;

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex justify-center px-4 mb-6 "
    >
      <div
        className="
          w-full max-w-4xl
          flex items-center gap-3
          rounded-full
         bg-[#303030]
         
          px-5 py-3
          shadow-[0_12px_20px_rgba(0,0,0,0.45)]
        "
      >
        {/* Left: plus icon */}
        <button
          type="button"
          className="
        bg-[#303030]
            flex h-8 w-8 items-center justify-center
            rounded-full border border-neutral-600
            text-neutral-100
            hover:bg-neutral-800
            transition
          "
        >
          
         < FaPlus/>
        </button>

        {/* Input */}
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder={placeholder}
          disabled={isThinking}
          className={`
            flex-1 bg-transparent outline-none border-none
            text-neutral-100 text-base
            placeholder:text-neutral-500
            ${isThinking ? 'opacity-70 cursor-not-allowed' : ''}
          `}
        />

        {/* Right side: mic / send / stop */}
        <div className="flex items-center gap-2">
          {isThinking ? (
            // STOP BUTTON
            <button
              type="button"
              onClick={onStop}
              className="
                flex h-8 w-8 items-center justify-center
                rounded-full bg-red-600/90
                hover:bg-red-500
                transition
              "
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-neutral-100"
                aria-hidden="true"
              >
                <rect x="7" y="7" width="10" height="10" fill="currentColor" />
              </svg>
            </button>
          ) : hasText ? (
            // SEND BUTTON (cuando hay texto)
            <button
              type="submit"
              className="
                flex h-8 w-8 items-center justify-center
                rounded-full bg-white
                text-neutral-900
                hover:bg-white
                transition
              "
            >
             <FaArrowUp />
            </button>
          ) : (
            // MIC BUTTON (sin texto)
            <button
              type="button"
              className="
                flex h-8 w-8 items-center justify-center
                rounded-full bg-neutral-800
                hover:bg-neutral-700
                transition
              "
            >
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4 text-neutral-100"
                aria-hidden="true"
              >
                <path
                  d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3Z"
                  fill="currentColor"
                />
                <path
                  d="M7 11a1 1 0 0 0-2 0 7 7 0 0 0 6 6.93V20H9a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2h-2v-2.07A7 7 0 0 0 19 11a1 1 0 1 0-2 0 5 5 0 0 1-10 0Z"
                  fill="currentColor"
                />
              </svg>
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
