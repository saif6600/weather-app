/**
 * useWeather.js
 * ─────────────
 * Custom hook that encapsulates all weather-fetching state.
 * Components stay thin — they only call this hook.
 */

import { useState, useEffect, useCallback } from 'react';
import { fetchCurrentWeather, fetchForecast } from '../services/weatherService';

const STORAGE_KEYS = {
  lastCity: 'wx_last_city',
  unit: 'wx_unit',
};

/**
 * @param {string} apiKey - OpenWeatherMap API key (from env)
 * @param {string} defaultCity - City to load on mount
 */
export function useWeather(apiKey, defaultCity = 'Mumbai') {
  // ── State ──────────────────────────────────────────────────────
  const [weather, setWeather]   = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState(null);

  // Persist unit preference across sessions
  const [unit, setUnit] = useState(
    () => localStorage.getItem(STORAGE_KEYS.unit) || 'metric'
  );

  // Remember the last successfully searched city
  const [city, setCity] = useState(
    () => localStorage.getItem(STORAGE_KEYS.lastCity) || defaultCity
  );

  // ── Fetch logic ───────────────────────────────────────────────
  const fetchWeather = useCallback(
    async (searchCity) => {
      const target = (searchCity || city).trim();
      if (!target) return;
      if (!apiKey) {
        setError('API key is missing. Please add VITE_OPENWEATHER_API_KEY to your .env file.');
        return;
      }

      setLoading(true);
      setError(null);

      try {
        // Run both requests in parallel — forecast is non-critical
        const [currentData, forecastData] = await Promise.all([
          fetchCurrentWeather(target, unit, apiKey),
          fetchForecast(target, unit, apiKey),
        ]);

        setWeather(currentData);
        setForecast(forecastData);
        setCity(target);
        localStorage.setItem(STORAGE_KEYS.lastCity, target);
      } catch (err) {
        setError(err.message);
        // Keep the last successful data visible while showing the error
      } finally {
        setLoading(false);
      }
    },
    [unit, apiKey] // city is intentionally excluded — we pass it as arg
  );

  // ── Toggle °C / °F ────────────────────────────────────────────
  const toggleUnit = useCallback(() => {
    setUnit((prev) => {
      const next = prev === 'metric' ? 'imperial' : 'metric';
      localStorage.setItem(STORAGE_KEYS.unit, next);
      return next;
    });
  }, []);

  // ── Refetch when unit changes ─────────────────────────────────
  useEffect(() => {
    fetchWeather(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit]);

  // ── Initial load ──────────────────────────────────────────────
  useEffect(() => {
    fetchWeather(city);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount

  return {
    weather,
    forecast,
    loading,
    error,
    unit,
    city,
    fetchWeather,
    toggleUnit,
  };
}
