import { GoogleGenAI, Type } from "@google/genai";
import { CartItemType, ChefTip } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const getChefSuggestion = async (cartItems: CartItemType[]): Promise<ChefTip | null> => {
  if (cartItems.length === 0) return null;

  const ingredients = cartItems.map(item => item.name).join(', ');

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `I have the following ingredients in my shopping cart: ${ingredients}. Suggest a simple, creative dish name I can make (or almost make) with these, and a one sentence tip on how to prepare it nicely.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Name of the dish" },
            suggestion: { type: Type.STRING, description: "A helpful preparation tip" }
          },
          required: ["title", "suggestion"]
        }
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text) as ChefTip;

  } catch (error) {
    console.error("Failed to get chef suggestion:", error);
    return null;
  }
};
