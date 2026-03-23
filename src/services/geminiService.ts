import { GoogleGenAI } from "@google/genai";
import { Language } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function getHealthTips(
  weightHistory: { date: string; weight: number }[],
  dailyCalories: number,
  language: Language
) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    You are a professional sports and nutrition coach. 
    Based on the following user data, provide 3 short, actionable, and professional health tips.
    
    User Data:
    - Weight History: ${JSON.stringify(weightHistory)}
    - Daily Calorie Goal: ${dailyCalories}
    
    Current Language: ${language}
    
    Return the tips as a simple list. Keep it concise and professional.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });
    return response.text || "Could not generate tips at this moment.";
  } catch (error) {
    console.error("Error generating health tips:", error);
    return "Error generating tips. Please check your connection.";
  }
}

export async function analyzeFoodImage(base64Image: string, language: Language) {
  const model = "gemini-3-flash-preview";
  
  const prompt = `
    Analyze this image of food and provide:
    1. The name of the food.
    2. Estimated calories.
    3. A brief nutritional breakdown (protein, carbs, fats).
    
    Current Language: ${language}
    
    Keep the response concise and professional.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: [
        { text: prompt },
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Image.split(',')[1] || base64Image,
          },
        },
      ],
    });
    return response.text || "Could not analyze the image.";
  } catch (error) {
    console.error("Error analyzing food image:", error);
    return "Error analyzing image. Please try again.";
  }
}
