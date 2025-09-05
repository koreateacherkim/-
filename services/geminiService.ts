
import { GoogleGenAI, Modality, Part } from "@google/genai";
import { FigureStyle } from '../types';
import { fileToBase64 } from "../utils/fileUtils";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const getPromptForStyle = (style: FigureStyle): string => {
  switch (style) {
    case FigureStyle.Cartoon:
      return "Transform the person in this photo into a playful 3D cartoon-style figure. The style should be vibrant and exaggerated, similar to modern animated movie characters.";
    case FigureStyle.Miniature:
      return "Convert the person in this photo into a highly detailed 3D miniature figure, suitable for tabletop gaming. Emphasize textures, equipment, and a dynamic pose on a simple stand.";
    case FigureStyle.Realistic:
      return "Recreate the person in this photo as a hyper-realistic 3D digital figure. Focus on lifelike skin textures, realistic hair, and natural lighting to make it look like a high-fidelity digital human.";
    default:
      throw new Error(`Unknown style: ${style}`);
  }
};


export const generateFigure = async (imageFile: File, style: FigureStyle): Promise<string> => {
  try {
    const base64Image = await fileToBase64(imageFile);
    const prompt = getPromptForStyle(style);

    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: imageFile.type,
      },
    };

    const textPart = {
      text: prompt,
    };

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents: {
        parts: [imagePart, textPart],
      },
      config: {
          responseModalities: [Modality.IMAGE, Modality.TEXT],
      },
    });
    
    const imageParts = response.candidates?.[0]?.content?.parts.filter(part => part.inlineData);

    if (!imageParts || imageParts.length === 0 || !imageParts[0].inlineData) {
      // Check for text part for potential error message from model
      const textPart = response.candidates?.[0]?.content?.parts.find(part => part.text);
      if (textPart?.text) {
        throw new Error(`Model returned a text response: ${textPart.text}`);
      }
      throw new Error("The API did not return an image. Please try again.");
    }

    return imageParts[0].inlineData.data;
  } catch (error) {
    console.error("Error generating figure with Gemini API:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate image: ${error.message}`);
    }
    throw new Error("An unexpected error occurred while communicating with the AI.");
  }
};
