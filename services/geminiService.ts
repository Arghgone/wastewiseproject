
import { GoogleGenAI, Type } from "@google/genai";
import { CulturalContext } from "../types";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_API_KEY });

export interface FoodInsight {
  tip: string;
  waterImpact: number;
  rescueRecipe: string;
}

export interface VoiceParsedItem {
  name: string;
  quantity: string;
  category: string;
  price: number;
  expiryDays: number;
  tip: string;
  waterImpact: number;
  rescueRecipe: string;
}

export interface RemixResult {
  title: string;
  description: string;
}

export interface ChatResponse {
  answer: string;
  followUps: string[];
}

export async function getFoodInsight(foodName: string, context?: CulturalContext): Promise<FoodInsight> {
  const contextPrompt = context
    ? `Current context: Season: ${context.season}, Festival: ${context.festival}, Dietary Filter: ${context.dietaryFilter}. `
    : "";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an expert in Indian kitchen management. ${contextPrompt}Provide a storage tip (considering the season), average water footprint (liters), and a quick Indian rescue recipe for ${foodName} nearing expiry. Ensure the recipe respects the dietary filter and festival context if provided.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            tip: { type: Type.STRING, description: "Actionable storage tip for Indian climate." },
            waterImpact: { type: Type.NUMBER, description: "Liters of water to produce one portion." },
            rescueRecipe: { type: Type.STRING, description: "Short recipe title." },
          },
          required: ["tip", "waterImpact", "rescueRecipe"],
        },
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Error:", error);
    return {
      tip: "Store in a cool place away from sunlight.",
      waterImpact: 250,
      rescueRecipe: "Mix into Paratha dough",
    };
  }
}

export async function parseVoiceLog(transcript: string): Promise<VoiceParsedItem[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Parse this Indian grocery shopping list transcript into a JSON array. Handle bilingual input (English/Hindi/Hinglish). Estimate missing fields based on common Indian market data. Transcript: "${transcript}"`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING, description: "Common English name of the item." },
              quantity: { type: Type.STRING, description: "Quantity with unit (e.g. 1kg, 500ml)." },
              category: { type: Type.STRING, enum: ['Vegetables', 'Fruit', 'Dairy', 'Bakery', 'Prepared', 'Grains', 'Other'] },
              price: { type: Type.NUMBER, description: "Estimated price in INR." },
              expiryDays: { type: Type.NUMBER, description: "Estimated shelf life in days." },
              tip: { type: Type.STRING, description: "Indian kitchen storage tip." },
              waterImpact: { type: Type.NUMBER, description: "Estimated water footprint in Liters." },
              rescueRecipe: { type: Type.STRING, description: "Indian rescue recipe name." },
            },
            required: ["name", "quantity", "category", "price", "expiryDays", "tip", "waterImpact", "rescueRecipe"],
          }
        },
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Voice Parsing Error:", error);
    return [];
  }
}

export async function scanReceipt(base64Data: string): Promise<VoiceParsedItem[]> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        {
          inlineData: {
            mimeType: "image/jpeg",
            data: base64Data,
          },
        },
        {
          text: "Extract grocery items from this receipt. Include price, quantity, and name. Estimate category, expiryDays, tip, waterImpact, and rescueRecipe as per Indian standards. Return a JSON array."
        }
      ],
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              quantity: { type: Type.STRING },
              category: { type: Type.STRING, enum: ['Vegetables', 'Fruit', 'Dairy', 'Bakery', 'Prepared', 'Grains', 'Other'] },
              price: { type: Type.NUMBER },
              expiryDays: { type: Type.NUMBER },
              tip: { type: Type.STRING },
              waterImpact: { type: Type.NUMBER },
              rescueRecipe: { type: Type.STRING },
            },
            required: ["name", "quantity", "category", "price", "expiryDays", "tip", "waterImpact", "rescueRecipe"],
          }
        },
      },
    });

    return JSON.parse(response.text);
  } catch (error) {
    console.error("Receipt Scanning Error:", error);
    return [];
  }
}

export async function getLeftoverRemix(items: string[], context?: CulturalContext): Promise<RemixResult> {
  const contextPrompt = context
    ? `Current context: Season: ${context.season}, Festival: ${context.festival}, Dietary Filter: ${context.dietaryFilter}. `
    : "";

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are an expert Indian chef. ${contextPrompt}Suggest a creative "Remix" recipe using these leftovers: ${items.join(', ')}. Respect the current seasonal, festival and dietary context. Keep it short.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Creative name of the remix dish." },
            description: { type: Type.STRING, description: "One sentence instruction on how to mix them." },
          },
          required: ["title", "description"],
        },
      },
    });
    return JSON.parse(response.text);
  } catch (error) {
    return { title: "Mix & Match Paratha", description: "Mash leftovers into flour dough with spices and grill." };
  }
}

export async function getChatbotResponse(message: string, history: { role: 'user' | 'model', text: string }[]): Promise<ChatResponse> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: [{ text: h.text }] })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: "You are 'WasteWise AI', a specialized assistant for Indian kitchens focused on zero food waste. You help users with food storage, leftover recipes, and understanding the environmental impact (water/carbon) of their food. Always provide a concise answer followed by 3 short, relevant follow-up suggestion chips.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            answer: { type: Type.STRING, description: "The main text response." },
            followUps: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Exactly 3 follow-up question suggestions for the user."
            }
          },
          required: ["answer", "followUps"]
        }
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Chat Error:", error);
    return {
      answer: "I'm having a bit of trouble connecting right now, but I'm always here to help you save food! What else would you like to know?",
      followUps: ["How to store milk?", "Dal rescue recipes", "Eco-impact of rice"]
    };
  }
}
