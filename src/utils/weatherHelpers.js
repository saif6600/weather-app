/**
 * weatherHelpers.js
 * ──────────────────
 * Pure utility functions — no React, no side effects.
 */

/**
 * Maps an OpenWeatherMap main condition string to a UI theme.
 * Each theme contains gradient stops and a text-contrast mode.
 *
 * @param {string} condition - e.g. "Clear", "Rain", "Clouds"
 * @returns {{ from: string, to: string, accent: string, mode: 'light'|'dark' }}
 */
export function getWeatherTheme(condition) {
  const themes = {
    Clear:        { from: '#FF6B35', to: '#F7C59F', accent: '#FF6B35', mode: 'light' },
    Clouds:       { from: '#4A5568', to: '#718096', accent: '#A0AEC0', mode: 'light' },
    Rain:         { from: '#1A365D', to: '#2B6CB0', accent: '#63B3ED', mode: 'dark'  },
    Drizzle:      { from: '#2C5282', to: '#4299E1', accent: '#90CDF4', mode: 'dark'  },
    Thunderstorm: { from: '#1A202C', to: '#2D3748', accent: '#9F7AEA', mode: 'dark'  },
    Snow:         { from: '#BEE3F8', to: '#EBF8FF', accent: '#4299E1', mode: 'dark'  },
    Mist:         { from: '#5A6170', to: '#8898AA', accent: '#CBD5E0', mode: 'light' },
    Smoke:        { from: '#4A4A4A', to: '#6E6E6E', accent: '#A0A0A0', mode: 'light' },
    Haze:         { from: '#C4A35A', to: '#E8C97E', accent: '#D69E2E', mode: 'dark'  },
    Dust:         { from: '#B7791F', to: '#D69E2E', accent: '#ECC94B', mode: 'dark'  },
    Fog:          { from: '#6E7E8B', to: '#9EB3C2', accent: '#CBD5E0', mode: 'light' },
    Sand:         { from: '#C09542', to: '#E5BE7C', accent: '#ECC94B', mode: 'dark'  },
    Ash:          { from: '#3D3D3D', to: '#6B6B6B', accent: '#A0A0A0', mode: 'light' },
    Squall:       { from: '#1E3A5F', to: '#2B6CB0', accent: '#63B3ED', mode: 'dark'  },
    Tornado:      { from: '#1A202C', to: '#4A5568', accent: '#FC8181', mode: 'dark'  },
  };
  return themes[condition] ?? { from: '#0F172A', to: '#1E3A5F', accent: '#60A5FA', mode: 'dark' };
}

/**
 * Returns an emoji icon for an OWM icon code — used as a fallback
 * when the OWM CDN icon image fails to load.
 */
export function getFallbackEmoji(iconCode) {
  const map = {
    '01d': '☀️',  '01n': '🌙',
    '02d': '⛅',  '02n': '☁️',
    '03d': '☁️',  '03n': '☁️',
    '04d': '☁️',  '04n': '☁️',
    '09d': '🌧️', '09n': '🌧️',
    '10d': '🌦️', '10n': '🌧️',
    '11d': '⛈️', '11n': '⛈️',
    '13d': '❄️',  '13n': '❄️',
    '50d': '🌫️', '50n': '🌫️',
  };
  return map[iconCode] ?? '🌡️';
}

/**
 * Returns a human-readable wind direction from degrees.
 * @param {number} deg
 */
export function getWindDirection(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}

/**
 * Returns the unit symbol for temperature.
 * @param {'metric'|'imperial'} unit
 */
export function getTempSymbol(unit) {
  return unit === 'metric' ? '°C' : '°F';
}

/**
 * Returns the wind speed unit label.
 * @param {'metric'|'imperial'} unit
 */
export function getWindUnit(unit) {
  return unit === 'metric' ? 'm/s' : 'mph';
}

/**
 * Converts a Unix UTC timestamp + timezone offset to a local time string.
 * @param {number} timestamp - Unix seconds
 * @param {number} timezoneOffset - Seconds east of UTC
 */
export function formatLocalTime(timestamp, timezoneOffset) {
  const utcMs = timestamp * 1000;
  const localMs = utcMs + timezoneOffset * 1000;
  const d = new Date(localMs);
  return d.toUTCString().replace('GMT', '').trim().slice(0, -4);
}

/**
 * Derives a friendly "feels like" description.
 * @param {number} actual - Actual temperature
 * @param {number} feelsLike - Feels-like temperature
 * @param {'metric'|'imperial'} unit
 */
export function feelsLikeLabel(actual, feelsLike, unit) {
  const diff = Math.abs(actual - feelsLike);
  if (diff < 2) return 'Feels about right';
  return feelsLike < actual ? 'Feels colder' : 'Feels warmer';
}
