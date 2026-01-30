# weather-cli ✅

Simple Node.js CLI to get current weather using Open-Meteo APIs (no API key required).

## Requirements
- Node.js >= 18 (uses built-in fetch)

## Setup
1. cd weather-cli
2. npm install

## Usage
- Get weather for a city:
  `node ./bin/weather.js "New York"`
- Install globally (optional):
  `npm install -g .` then run `weather "New York"`
- Output JSON:
  `node ./bin/weather.js "New York" --json`
- Use imperial units:
  `node ./bin/weather.js "New York" --units imperial`

## Notes
- Uses Open-Meteo geocoding to resolve city names and the Open-Meteo forecast API for current weather.
- No API key required.

Enjoy! ☀️
