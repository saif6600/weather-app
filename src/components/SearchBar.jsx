/**
 * SearchBar.jsx
 * ─────────────
 * Controlled search input with submit handling.
 * Props:
 *   onSearch(city: string) — called when user submits
 *   disabled?: boolean
 */

import { useState } from 'react';

export default function SearchBar({ onSearch, disabled = false }) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) {
      onSearch(trimmed);
    }
  };

  return (
    <form className="search-form" onSubmit={handleSubmit} role="search">
      <div className="search-wrapper">
        {/* Search icon */}
        <svg
          className="search-icon"
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>

        <input
          type="text"
          className="search-input"
          placeholder="Search city…"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={disabled}
          aria-label="Search for a city"
          autoComplete="off"
          spellCheck="false"
        />

        {/* Clear button — only visible when there's input */}
        {inputValue && (
          <button
            type="button"
            className="search-clear"
            onClick={() => setInputValue('')}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}

        <button
          type="submit"
          className="search-submit"
          disabled={disabled || !inputValue.trim()}
          aria-label="Search"
        >
          Search
        </button>
      </div>
    </form>
  );
}
