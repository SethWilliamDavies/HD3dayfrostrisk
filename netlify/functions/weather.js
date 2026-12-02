exports.handler = async (event) => {
  try {
    const apiKey = process.env.OPEN_METEO_API_KEY;

    if (!apiKey) {
      return {
        statusCode: 500,
        body: JSON.stringify({ error: "Missing Open-Meteo API key" })
      };
    }

    const { latitude, longitude } = event.queryStringParameters || {};

    if (!latitude || !longitude) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Missing coordinates" })
      };
    }

    const params = new URLSearchParams({
      latitude,
      longitude,
      hourly: "temperature_2m",
      temperature_unit: "fahrenheit",
      timezone: "auto",
      forecast_days: "5",
      apikey: apiKey
    });

    const response = await fetch(
      `https://customer-api.open-meteo.com/v1/forecast?${params}`
    );

    return {
      statusCode: response.status,
      headers: {
        "Content-Type": "application/json"
      },
      body: await response.text()
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Weather request failed" })
    };
  }
};
