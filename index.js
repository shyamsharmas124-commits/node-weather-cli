const https = require('https');

/**
 * Fetches weather data for a given city using the wttr.in API
 * @param {string} city - The city name
 * @returns {Promise} Promise that resolves with weather data
 */
function fetchWeather(city) {
  return new Promise((resolve, reject) => {
    const url = `https://wttr.in/${encodeURIComponent(city)}?format=j1`;

    https.get(url, (response) => {
      let data = '';

      // Collect data chunks
      response.on('data', (chunk) => {
        data += chunk;
      });

      // Process complete response
      response.on('end', () => {
        try {
          const weatherData = JSON.parse(data);
          resolve(weatherData);
        } catch (error) {
          reject(new Error('Failed to parse weather data'));
        }
      });
    }).on('error', (error) => {
      reject(new Error(`Network error: ${error.message}`));
    });
  });
}

/**
 * Extracts temperature and weather description from API response
 * @param {object} weatherData - The weather data from the API
 * @returns {object} Object containing temperature and description
 */
function extractWeatherInfo(weatherData) {
  try {
    const currentCondition = weatherData.current_condition[0];
    const temperature = currentCondition.temp_C;
    const description = currentCondition.weatherDesc[0].value;

    return {
      temperature,
      description
    };
  } catch (error) {
    throw new Error('Invalid weather data format');
  }
}

/**
 * Main function to run the CLI application
 */
async function main() {
  // Get city name from command-line arguments
  const city = process.argv[2];

  // Validate that a city was provided
  if (!city) {
    console.error('Usage: node index.js "<city-name>"');
    console.error('Example: node index.js "London"');
    process.exit(1);
  }

  try {
    console.log(`Fetching weather for ${city}...`);

    // Fetch weather data
    const weatherData = await fetchWeather(city);

    // Extract relevant information
    const { temperature, description } = extractWeatherInfo(weatherData);

    // Display the result in the required format
    console.log(`Weather in ${city}: ${temperature}°C, ${description}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

// Run the application
main();
