# Node.js Weather CLI Application

A command-line interface (CLI) application that fetches and displays the current weather for any city.

## Features

- Simple command-line interface
- Real-time weather data from wttr.in API
- Shows temperature in Celsius and weather conditions
- Error handling for invalid cities and network issues
- No external dependencies (uses Node.js built-in modules)

## Installation

1. Clone or download this repository
2. Navigate to the project directory

```bash
cd node-weather-cli
```

## Usage

Run the application with a city name as an argument:

```bash
node index.js "London"
```

### Example Output

```
Fetching weather for London...
Weather in London: 15°C, Partly cloudy
```

### Examples with Different Cities

```bash
node index.js "New York"
node index.js "Tokyo"
node index.js "Paris"
```

## Error Handling

If no city is provided, the application displays helpful usage instructions:

```bash
node index.js
```

Output:
```
Usage: node index.js "<city-name>"
Example: node index.js "London"
```

## Project Structure

```
node-weather-cli/
+-- index.js          # Main CLI application
+-- package.json      # Project configuration
+-- README.md         # Documentation
```

## How It Works

1. **Accepts Input**: Reads the city name from command-line arguments
2. **Fetches Data**: Makes an HTTPS request to the wttr.in API
3. **Parses Response**: Extracts temperature and weather description
4. **Displays Output**: Shows the result in a user-friendly format

## API Used

This application uses the **wttr.in** API:
- Endpoint: `https://wttr.in/{city}?format=j1`
- Free service, no API key required
- Returns JSON weather data

## Code Highlights

The application demonstrates:
- Asynchronous programming with Promises and async/await
- HTTP requests using Node.js built-in `https` module
- JSON parsing and data extraction
- Error handling and user feedback
- Command-line argument processing

## License

ISC
