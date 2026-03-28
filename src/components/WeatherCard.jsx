/**
 * WeatherCard.jsx
 * ───────────────
 * Primary weather display card.
 * Props:
 *   weather:  OWM current weather object
 *   unit:     'metric' | 'imperial'
 *   onToggleUnit: () => void
 */

import { useState } from 'react';
import { getIconUrl, getFallbackEmoji } from '../services/weatherService';
import { getTempSymbol, formatLocalTime } from '../utils/weatherHelpers';
import WeatherDetails from './WeatherDetails';

export default function WeatherCard({ weather, unit, onToggleUnit }) {
  const [iconError, setIconError] = useState(false);

  const { name, sys, main, weather: conditions, wind, timezone } = weather;
  const condition = conditions[0]; // primary weather condition
  const tempSymbol = getTempSymbol(unit);
  const iconUrl = getIconUrl(condition.icon);
  const localTime = formatLocalTime(weather.dt, timezone);

  return (
    <article className="weather-card" aria-label={`Weather for ${name}`}>
      {/* ── Header: location + time ── */}
      <header className="card-header">
        <div className="location-info">
          <h1 className="city-name">
            {name}
            <span className="country-badge">{sys.country}</span>
          </h1>
          <time className="local-time" dateTime={new Date(weather.dt * 1000).toISOString()}>
            {localTime}
          </time>
        </div>

        {/* Unit toggle button */}
        <button
          className="unit-toggle"
          onClick={onToggleUnit}
          aria-label={`Switch to ${unit === 'metric' ? 'Fahrenheit' : 'Celsius'}`}
          title="Toggle temperature unit"
        >
          <span className={unit === 'metric' ? 'unit-active' : ''}>°C</span>
          <span className="unit-divider">/</span>
          <span className={unit === 'imperial' ? 'unit-active' : ''}>°F</span>
        </button>
      </header>

      {/* ── Main temperature display ── */}
      <section className="temp-section" aria-label="Current temperature">
        <div className="weather-icon-wrapper">
          {iconError ? (
            <span className="weather-emoji" role="img" aria-label={condition.description}>
              {getFallbackEmoji(condition.icon)}
            </span>
          ) : (
            <img
              className="weather-icon"
              src={iconUrl}
              alt={condition.description}
              onError={() => setIconError(true)}
            />
          )}
        </div>

        <div className="temp-display">
          <span className="temp-value">
            {Math.round(main.temp)}
            <sup className="temp-symbol">{tempSymbol}</sup>
          </span>
          <span className="temp-range">
            H: {Math.round(main.temp_max)}{tempSymbol} &nbsp;·&nbsp;
            L: {Math.round(main.temp_min)}{tempSymbol}
          </span>
        </div>
      </section>

      {/* ── Condition label ── */}
      <p className="condition-label">{condition.description}</p>

      {/* ── Divider ── */}
      <div className="card-divider" aria-hidden="true" />

      {/* ── Detailed stats grid ── */}
      <WeatherDetails weather={weather} unit={unit} />
    </article>
  );
}
