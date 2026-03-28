/**
 * App.jsx
 * ───────
 * Root component. Wires together the hook, layout, and all child components.
 * API key is read from the Vite environment variable.
 */

import { useEffect } from 'react';
import SearchBar    from './components/SearchBar';
import WeatherCard  from './components/WeatherCard';
import Loader       from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import { useWeather } from './hooks/useWeather';
import { getWeatherTheme } from './utils/weatherHelpers';

// Read the API key once at module level — set in your .env file
const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || '';

export default function App() {
  const {
    weather,
    loading,
    error,
    unit,
    city,
    fetchWeather,
    toggleUnit,
  } = useWeather(API_KEY, 'Mumbai');

  // ── Dynamic background gradient based on weather condition ──
  const condition = weather?.weather?.[0]?.main;
  const theme = getWeatherTheme(condition);

  useEffect(() => {
    // Apply CSS variables to :root so the gradient updates reactively
    const root = document.documentElement;
    root.style.setProperty('--theme-from', theme.from);
    root.style.setProperty('--theme-to', theme.to);
    root.style.setProperty('--theme-accent', theme.accent);
  }, [theme]);

  return (
    <div className="app-shell">
      {/* Animated background layer */}
      <div className="bg-gradient" aria-hidden="true" />

      <main className="app-main">
        {/* ── Branding ── */}
        <header className="app-header">
          <div className="brand">
            <span className="brand-icon">🌤</span>
            <span className="brand-name">WeatherNow</span>
          </div>
        </header>

        {/* ── Search ── */}
        <SearchBar onSearch={fetchWeather} disabled={loading} />

        {/* ── API key warning (dev-only hint) ── */}
        {!API_KEY && (
          <div className="api-warning" role="alert">
            <strong>⚠ No API key found.</strong> Add{' '}
            <code>VITE_OPENWEATHER_API_KEY=your_key</code> to your{' '}
            <code>.env</code> file, then restart the dev server.{' '}
            <a
              href="https://openweathermap.org/api"
              target="_blank"
              rel="noopener noreferrer"
            >
              Get a free key →
            </a>
          </div>
        )}

        {/* ── Content area ── */}
        <section className="content-area" aria-live="polite">
          {loading && <Loader />}

          {error && !loading && (
            <ErrorMessage
              message={error}
              onRetry={() => fetchWeather(city)}
            />
          )}

          {weather && !loading && (
            <WeatherCard
              weather={weather}
              unit={unit}
              onToggleUnit={toggleUnit}
            />
          )}
        </section>

        {/* ── Footer ── */}
        <footer className="app-footer">
          Data from{' '}
          <a
            href="https://openweathermap.org"
            target="_blank"
            rel="noopener noreferrer"
          >
            OpenWeatherMap
          </a>
        </footer>
      </main>
    </div>
  );
}
