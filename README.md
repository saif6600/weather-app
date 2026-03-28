# 🌤 WeatherNow — React Weather App

A production-ready weather application built with **React + Vite**, featuring real-time weather data, dynamic theming, and a clean glassmorphism UI.

---

## ✨ Features

| Feature | Details |
|---|---|
| 🔍 City search | Search any city worldwide |
| 🌡 Temperature | Current, high/low, feels-like |
| 💧 Humidity | With comfort level indicator |
| 💨 Wind | Speed + compass direction |
| 👁 Visibility | In kilometres |
| ☁️ Cloud cover | Percentage + label |
| 📊 Pressure | hPa with trend hint |
| 🎨 Dynamic background | Gradient changes with weather condition |
| °C / °F toggle | Persisted across sessions |
| 🏙 Last city memory | Remembers your last search |
| ⏳ Loading state | Animated dual-ring spinner |
| ❌ Error handling | User-friendly messages with retry |
| 📱 Responsive | Mobile, tablet, and desktop |

---

## 🚀 Quick Start

### 1. Clone / Download

```bash
cd weather-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up your API key

```bash
cp .env.example .env
```

Open `.env` and fill in your key:

```
VITE_OPENWEATHER_API_KEY=your_actual_key_here
```

> 🔑 **Get a free API key** at [openweathermap.org/api](https://openweathermap.org/api)  
> The free tier includes 1,000 calls/day — more than enough.

### 4. Run development server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

---

## 🏗 Project Structure

```
weather-app/
├── src/
│   ├── components/
│   │   ├── SearchBar.jsx       # Controlled search input
│   │   ├── WeatherCard.jsx     # Main weather display card
│   │   ├── WeatherDetails.jsx  # Stats grid (humidity, wind, etc.)
│   │   ├── Loader.jsx          # Animated loading spinner
│   │   └── ErrorMessage.jsx    # Error state with retry
│   ├── services/
│   │   └── weatherService.js   # All API calls (OWM REST)
│   ├── hooks/
│   │   └── useWeather.js       # Custom hook — all weather state
│   ├── utils/
│   │   └── weatherHelpers.js   # Pure utility functions
│   ├── App.jsx                 # Root component + layout
│   ├── App.css                 # Global design system styles
│   └── main.jsx                # React DOM entry point
├── .env.example                # Environment variable template
├── index.html
├── vite.config.js
└── package.json
```

---

## 🧩 Component Overview

### `useWeather(apiKey, defaultCity)` — Custom Hook
The single source of truth for all weather state.

```js
const { weather, forecast, loading, error, unit, city, fetchWeather, toggleUnit } = useWeather(API_KEY, 'Mumbai');
```

### `weatherService.js` — API Layer
All fetch logic lives here. Swap this file to change providers.

```js
fetchCurrentWeather(city, unit, apiKey)  // → OWM /weather
fetchForecast(city, unit, apiKey)        // → OWM /forecast
getIconUrl(iconCode)                     // → CDN icon URL
getFallbackEmoji(iconCode)               // → emoji fallback
```

### `weatherHelpers.js` — Pure Utilities
No React, no side effects — just data transformations.

```js
getWeatherTheme(condition)    // → { from, to, accent, mode }
getWindDirection(deg)         // → "NE", "SW", etc.
getTempSymbol(unit)           // → "°C" or "°F"
formatLocalTime(ts, offset)   // → human-readable local time
```

---

## 🔌 API Used

**OpenWeatherMap — Current Weather Data (v2.5)**

| Endpoint | Used for |
|---|---|
| `/data/2.5/weather` | Current weather + conditions |
| `/data/2.5/forecast` | 5-day forecast (parallel fetch) |
| `img/wn/{icon}@2x.png` | Weather condition icons |

---

## 🎨 Design Decisions

- **Glassmorphism** — frosted glass cards with `backdrop-filter: blur`
- **Dynamic gradients** — 13 condition-mapped background themes
- **Syne** (display) + **DM Sans** (body) — distinctive font pairing
- **CSS custom properties** — `--theme-from`, `--theme-to`, `--theme-accent` updated by JS
- **No UI library** — pure CSS, zero component framework dependencies

---

## 📦 Build for Production

```bash
npm run build
```

Output goes to `/dist`. Deploy to Vercel, Netlify, or any static host.

```bash
# Preview the production build locally
npm run preview
```

---

## 🌐 Deploy to Vercel

1. Push to GitHub
2. Import repo in [vercel.com](https://vercel.com)
3. Add `VITE_OPENWEATHER_API_KEY` in Vercel → Settings → Environment Variables
4. Deploy ✅

---

## 📄 License

MIT — free to use in your portfolio.
