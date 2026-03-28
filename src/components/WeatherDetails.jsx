/**
 * WeatherDetails.jsx
 * ──────────────────
 * Grid of weather stat pills: humidity, wind, pressure, visibility.
 * Props:
 *   weather: OWM current weather object
 *   unit: 'metric' | 'imperial'
 */

import { getWindDirection, getWindUnit } from '../utils/weatherHelpers';

function StatCard({ icon, label, value, sub }) {
  return (
    <div className="stat-card">
      <span className="stat-icon" aria-hidden="true">{icon}</span>
      <div className="stat-body">
        <span className="stat-value">{value}</span>
        <span className="stat-label">{label}</span>
        {sub && <span className="stat-sub">{sub}</span>}
      </div>
    </div>
  );
}

export default function WeatherDetails({ weather, unit }) {
  const { main, wind, visibility, clouds } = weather;
  const windDir = getWindDirection(wind?.deg ?? 0);
  const windUnit = getWindUnit(unit);
  const visKm = visibility != null ? `${(visibility / 1000).toFixed(1)} km` : '—';

  return (
    <div className="details-grid">
      <StatCard
        icon="💧"
        label="Humidity"
        value={`${main.humidity}%`}
        sub={main.humidity > 70 ? 'High' : main.humidity < 30 ? 'Low' : 'Comfortable'}
      />
      <StatCard
        icon="💨"
        label="Wind"
        value={`${Math.round(wind?.speed ?? 0)} ${windUnit}`}
        sub={windDir}
      />
      <StatCard
        icon="🌡️"
        label="Feels like"
        value={`${Math.round(main.feels_like)}°`}
        sub={main.feels_like < main.temp ? 'Colder' : 'Warmer'}
      />
      <StatCard
        icon="📊"
        label="Pressure"
        value={`${main.pressure} hPa`}
        sub={main.pressure > 1013 ? 'High' : 'Low'}
      />
      <StatCard
        icon="☁️"
        label="Cloud cover"
        value={`${clouds?.all ?? 0}%`}
        sub={clouds?.all > 75 ? 'Overcast' : clouds?.all > 25 ? 'Partly' : 'Clear'}
      />
      <StatCard
        icon="👁️"
        label="Visibility"
        value={visKm}
        sub={visibility > 8000 ? 'Good' : visibility > 4000 ? 'Moderate' : 'Poor'}
      />
    </div>
  );
}
