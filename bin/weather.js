#!/usr/bin/env node
import { program } from 'commander';
import chalk from 'chalk';
import { geocode, getCurrentWeather } from '../src/api.js';

function cToF(c) {
  return (c * 9) / 5 + 32;
}

function weatherCodeToText(code) {
  const map = {
    0: 'Clear sky',
    1: 'Mainly clear',
    2: 'Partly cloudy',
    3: 'Overcast',
    45: 'Fog',
    48: 'Depositing rime fog',
    51: 'Drizzle: Light',
    53: 'Drizzle: Moderate',
    55: 'Drizzle: Dense intensity',
    56: 'Freezing Drizzle: Light',
    57: 'Freezing Drizzle: Dense intensity',
    61: 'Rain: Slight',
    63: 'Rain: Moderate',
    65: 'Rain: Heavy',
    66: 'Freezing Rain: Light',
    67: 'Freezing Rain: Heavy',
    71: 'Snow fall: Slight',
    73: 'Snow fall: Moderate',
    75: 'Snow fall: Heavy',
    77: 'Snow grains',
    80: 'Rain showers: Slight',
    81: 'Rain showers: Moderate',
    82: 'Rain showers: Violent',
    85: 'Snow showers slight',
    86: 'Snow showers heavy',
    95: 'Thunderstorm: Slight or moderate',
    96: 'Thunderstorm with slight hail',
    99: 'Thunderstorm with heavy hail'
  };
  return map[code] || `Code ${code}`;
}

program
  .name('weather')
  .description('Get current weather for a city (uses Open-Meteo)')
  .argument('<city...>', 'City name')
  .option('-u, --units <units>', 'units: metric|imperial', 'metric')
  .option('-j, --json', 'output raw JSON')
  .action(async (cityParts, options) => {
    const city = cityParts.join(' ');
    try {
      const locations = await geocode(city);
      if (!locations || locations.length === 0) {
        console.error(chalk.red('City not found.'));
        process.exit(1);
      }
      const loc = locations[0];
      const weather = await getCurrentWeather(loc.latitude, loc.longitude);

      if (options.json) {
        console.log(JSON.stringify({ location: loc, weather }, null, 2));
        return;
      }

      let temp = weather.temperature; // Celsius from API
      let tempUnit = '°C';
      if (options.units === 'imperial') {
        temp = Math.round(cToF(temp) * 10) / 10;
        tempUnit = '°F';
      }

      console.log(chalk.bold(`${loc.name}${loc.admin1 ? ', ' + loc.admin1 : ''}, ${loc.country}`));
      console.log(`${chalk.cyan('Temperature:')} ${temp}${tempUnit}`);
      console.log(`${chalk.cyan('Wind speed:')} ${weather.windspeed} m/s`);
      console.log(`${chalk.cyan('Condition:')} ${weatherCodeToText(weather.weathercode)}`);
    } catch (err) {
      console.error(chalk.red('Error:'), err.message);
      process.exit(1);
    }
  });

program.parse();
