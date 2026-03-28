/**
 * weatherService.js
 * ──────────────────
 * All OpenWeatherMap API calls are isolated in this module.
 * Swap this file to migrate to a different provider.
 */

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

/**
 * Builds a full OpenWeatherMap icon URL from an icon code.
 * @param {string} iconCode - e.g. "01d", "10n"
 * @returns {string} Full image URL (2x resolution)
 */
export const getIconUrl = (iconCode) =>
  `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

/**
 * Returns a fallback emoji for a given OWM icon code.
 * Used when the CDN image fails to load.
 * @param {string} iconCode
 * @returns {string}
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
 * Fetches current weather data for a city.
 * @param {string} city - City name
 * @param {'metric'|'imperial'} unit - Temperature unit
 * @param {string} apiKey - OpenWeatherMap API key
 * @returns {Promise<Object>} Parsed weather JSON
 * @throws {Error} Descriptive error based on HTTP status
 */
export async function fetchCurrentWeather(city, unit = 'metric', apiKey) {
  const url = new URL(`${BASE_URL}/weather`);
  url.searchParams.set('q', city);
  url.searchParams.set('appid', apiKey);
  url.searchParams.set('units', unit);

  const response = await fetch(url.toString());

  if (!response.ok) {
    const statusMessages = {
      401: 'Invalid API key. Please check your .env file.',
      404: `City "${city}" not found. Please try a different name.`,
      429: 'Too many requests. Please wait a moment and try again.',
    };
    const message =
      statusMessages[response.status] ||
      `Unexpected error (${response.status}). Please try again.`;
    throw new Error(message);
  }

  return response.json();
}

/**
 * Fetches a 5-day / 3-hour forecast for a city.
 * @param {string} city - City name
 * @param {'metric'|'imperial'} unit - Temperature unit
 * @param {string} apiKey - OpenWeatherMap API key
 * @returns {Promise<Object|null>} Parsed forecast JSON, or null on failure
 */
export async function fetchForecast(city, unit = 'metric', apiKey) {
  const url = new URL(`${BASE_URL}/forecast`);
  url.searchParams.set('q', city);
  url.searchParams.set('appid', apiKey);
  url.searchParams.set('units', unit);
  url.searchParams.set('cnt', '8'); // next 24 hours in 3h steps

  try {
    const response = await fetch(url.toString());
    if (!response.ok) return null;
    return response.json();
  } catch {
    return null; // forecast is non-critical — fail silently
  }
}
