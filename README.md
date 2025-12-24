# Final Project (ELEC3)

Three modern web apps: Calculator, Stopwatch, and Weather (OpenWeather).

## Quick Start

Open each `index.html` in your browser:

- `calculator/index.html` — calculator app
- `stopwatch/index.html` — stopwatch with laps
- `weather-api/index.html` — weather search (requires OpenWeather API key)

No build steps required.

## Weather App

- Click the "API Key" button to enter your OpenWeather API key. The key is stored in `localStorage` on your device.
- Enter a city (e.g., "Tokyo") and press Search.
- Toggle light/dark mode using the switch in the header.
- Units are metric (°C, m/s). Icons are loaded from OpenWeather.
- Footer credits: "Powered by OpenWeatherMap".

## Notes

- The calculator uses sanitized evaluation of expressions with +, −, ×, ÷, %, and parentheses.
- The stopwatch uses `requestAnimationFrame` for smooth, precise timing and supports laps.

## Troubleshooting

- If weather search fails, verify that your API key is active and that the city name is valid.
- Some browsers may block `dialog` without user gestures; click the "API Key" button to open it.
