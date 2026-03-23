import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface WeatherData {
  temp: number;
  condition: string;
  city: string;
}

export async function fetchWeather(lat: number, lon: number, lang: string): Promise<WeatherData> {
  try {
    // 1. Fetch raw weather data from Open-Meteo (Free, no key)
    const weatherRes = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
    const weatherData = await weatherRes.json();
    const temp = weatherData.current_weather.temperature;
    const weatherCode = weatherData.current_weather.weathercode;

    // 2. Use Gemini to get city name and translate weather code to a friendly string
    const prompt = `
      Coordinates: lat=${lat}, lon=${lon}
      Weather Code: ${weatherCode} (WMO code)
      Language: ${lang}
      
      Return a JSON object with:
      - city: The name of the city or area for these coordinates in the requested language.
      - condition: A short, friendly description of the weather condition (e.g., "Sunny", "Cloudy") in the requested language.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const aiResult = JSON.parse(response.text);

    return {
      temp,
      city: aiResult.city || "Unknown",
      condition: aiResult.condition || "Unknown"
    };
  } catch (error) {
    console.error("Weather fetch error:", error);
    throw error;
  }
}
