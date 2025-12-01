import { GoogleGenAI, Type, Schema } from "@google/genai";
import { IdentificationResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const identificationSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    scientificName: { type: Type.STRING },
    category: { type: Type.STRING },
    origin: { type: Type.STRING },
    description: { type: Type.STRING },
    confidence: { type: Type.NUMBER },
    funFact: { type: Type.STRING },
    careInstructions: { type: Type.STRING },
    warning: { type: Type.STRING },
  },
  required: ["name", "scientificName", "category", "origin", "description", "confidence", "funFact", "careInstructions"],
};

export const identifyObject = async (base64Image: string, additionalPrompt?: string): Promise<IdentificationResult> => {
  try {
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpeg|jpg|webp);base64,/, "");
    let promptText = "Analyze this image with high precision. Identify the main object and provide details.";
    if (additionalPrompt) promptText += ` User Context: "${additionalPrompt}".`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [{ inlineData: { mimeType: "image/jpeg", data: cleanBase64 } }, { text: promptText }],
      },
      config: { responseMimeType: "application/json", responseSchema: identificationSchema },
    });

    if (!response.text) throw new Error("No response from Gemini.");
    return JSON.parse(response.text) as IdentificationResult;
  } catch (error) {
    console.error("Gemini identification failed:", error);
    throw error;
  }
};