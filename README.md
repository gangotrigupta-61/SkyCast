# 🌤️ SkyCast

SkyCast is a responsive React weather application for searching a city and viewing its current weather conditions. It uses the OpenWeatherMap API and presents the result in a Material UI card with temperature, humidity, and weather-state details.

## ✨ Features

- 🔍 Search weather data by city name
- 🌡️ View temperature, minimum/maximum temperature, feels-like temperature, humidity, and conditions
- 🖼️ Weather-based icons and card images
- ⚠️ Inline handling for invalid city searches

## 🛠️ Tech Stack

- React 19
- Vite
- Material UI
- OpenWeatherMap API
- ESLint

## 📁 Project Structure

```text
src/
├── App.jsx          # Application entry component
├── WeatherApp.jsx   # Weather state and component composition
├── SearchBox.jsx    # City form and API request
├── InfoBox.jsx      # Weather card and visual state
├── App.css
├── index.css
├── InfoBox.css
└── searchbox.css
```

## 🚀 Getting Started

### 📋 Prerequisites

- Node.js 18 or newer
- npm
- An OpenWeatherMap API key

### 📦 Installation

```bash
npm install
```

Create a `.env` file in the project root:

```env
VITE_API_KEY=your_openweathermap_api_key
```

Restart the development server after changing environment variables.

### ▶️ Run Locally

```bash
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

## 📜 Available Scripts

```bash
npm run dev      # Start the development server
npm run build    # Create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## 🔑 API Configuration

SkyCast sends a metric-unit weather request to OpenWeatherMap:

```text
https://api.openweathermap.org/data/2.5/weather?q=CITY&appid=VITE_API_KEY&units=metric
```

Never commit a real API key. The `.env` file is included in `.gitignore`.

---

Thank you for checking out SkyCast! 🙌
