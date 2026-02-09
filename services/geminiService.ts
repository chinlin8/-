
import { GoogleGenAI, Type } from "@google/genai";
import { AircraftData } from "../types";

// Note: Video generation requires creating a new instance right before call 
// to ensure it uses the updated key from the selection dialog.
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

const AIRCRAFT_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    modelName: { type: Type.STRING },
    manufacturer: { type: Type.STRING },
    type: { type: Type.STRING },
    shortDescription: { type: Type.STRING },
    keyFeatures: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING } 
    },
    identificationTips: {
      type: Type.OBJECT,
      properties: {
        wings: { type: Type.STRING },
        engines: { type: Type.STRING },
        tail: { type: Type.STRING },
        fuselage: { type: Type.STRING },
        other: { type: Type.STRING }
      },
      required: ["wings", "engines", "tail", "fuselage", "other"]
    },
    specifications: {
      type: Type.OBJECT,
      properties: {
        range: { type: Type.STRING },
        cruiseSpeed: { type: Type.STRING },
        capacity: { type: Type.STRING },
        wingspan: { type: Type.STRING }
      },
      required: ["range", "cruiseSpeed", "capacity", "wingspan"]
    },
    historicalContext: { type: Type.STRING },
    funFacts: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING } 
    }
  },
  required: ["modelName", "manufacturer", "type", "shortDescription", "keyFeatures", "identificationTips", "specifications", "historicalContext", "funFacts"]
};

export const fetchAircraftInfo = async (model: string): Promise<AircraftData> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Explain the aircraft model "${model}" in detail for an educational website. Provide its manufacturer, type, features, visual identification markers (wings, engines, tail, fuselage), technical specs, history, and interesting facts. Translate everything to Traditional Chinese (zh-TW).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: AIRCRAFT_SCHEMA,
      },
    });

    const text = response.text;
    if (!text) throw new Error("No data received from Gemini");
    return JSON.parse(text) as AircraftData;
  } catch (error: any) {
    // Re-throw to be caught by App component with descriptive message
    throw error;
  }
};

export const generateAircraftImage = async (model: string): Promise<string> => {
  const ai = getAI();
  const prompt = `A highly detailed, professional aviation photography style photo of a ${model} flying through clear blue skies with fluffy clouds. 4k resolution, realistic lighting, dramatic angle showing wings and engines.`;
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: {
        imageConfig: { aspectRatio: "16:9" }
      }
    });

    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("Failed to generate image");
  } catch (error: any) {
    throw error;
  }
};

export const startVideoGeneration = async (model: string) => {
  const ai = getAI();
  const prompt = `A cinematic shot of a ${model} aircraft taking off from a busy international airport during sunset. Realistic motion, 1080p quality.`;
  
  try {
    let operation = await ai.models.generateVideos({
      model: 'veo-3.1-fast-generate-preview',
      prompt,
      config: {
        numberOfVideos: 1,
        resolution: '720p',
        aspectRatio: '16:9'
      }
    });
    return operation;
  } catch (error: any) {
    throw error;
  }
};

export const pollVideoStatus = async (operation: any) => {
  const ai = getAI();
  return await ai.operations.getVideosOperation({ operation });
};

export const fetchVideoContent = async (uri: string) => {
  const response = await fetch(`${uri}&key=${process.env.API_KEY}`);
  if (!response.ok) throw new Error("Failed to download video");
  const blob = await response.blob();
  return URL.createObjectURL(blob);
};
