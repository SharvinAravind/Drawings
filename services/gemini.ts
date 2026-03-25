
import { GoogleGenAI, Type } from "@google/genai";
import { AgeTier, Theme, PageType } from "../types";
import { AGE_RULES } from "../constants";

// Helper for handling API retries with exponential backoff
const withRetry = async <T>(fn: () => Promise<T>, retries = 5, delay = 2000): Promise<T> => {
  try {
    return await fn();
  } catch (error: any) {
    const isRateLimit = error?.message?.includes("429") || error?.status === 429 || error?.code === 429;
    if (retries > 0 && isRateLimit) {
      await new Promise(resolve => setTimeout(resolve, delay));
      return withRetry(fn, retries - 1, delay * 2);
    }
    throw error;
  }
};

/**
 * Generates black and white line art for coloring pages using Gemini image models.
 */
export const generateLineArt = async (
  theme: Theme, 
  ageTier: AgeTier, 
  pageType: PageType,
  specificSubject?: string
) => {
  const rules = AGE_RULES[ageTier];
  const prompt = `
    Create a professional high-quality black and white line art coloring page for a child aged ${ageTier}.
    Theme: ${theme}. 
    Subject: ${specificSubject}.
    LAYOUT RULE: The subject MUST fill the ENTIRE frame. NO UNNECESSARY WHITE SPACE AROUND THE OBJECT. TIGHT CROP.
    Style: Bold clean lines, pure white background, no gray, no shading, no background detail.
    Complexity: ${rules.complexity}.
  `;

  return withRetry(async () => {
    // Initializing a fresh instance to ensure we use the current API key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const imgResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: "1:1" } }
    });

    for (const part of imgResponse.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    throw new Error("No image part found");
  });
};

/**
 * Generates creative metadata for a coloring page including title, story, and color palette.
 */
export const generatePageMetadata = async (
  theme: Theme,
  ageTier: AgeTier,
  subject: string
) => {
  const prompt = `
    Generate creative metadata for a children's coloring page about "${subject}" in a "${theme}" book for age ${ageTier}:
    1. A creative title like "${subject}'s Fantastic Adventure" or "${subject}'s Magical Discovery".
    2. A short instruction for the child.
    3. A short story about the subject.
    4. A list of 5 recommended colors with names (e.g., { "name": "Sky Blue", "hex": "#87CEEB" }).
  `;

  return withRetry(async () => {
    // Initializing a fresh instance to ensure we use the current API key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            instruction: { type: Type.STRING },
            story: { type: Type.STRING },
            palette: { 
              type: Type.ARRAY,
              items: { 
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  hex: { type: Type.STRING }
                },
                required: ["name", "hex"]
              }
            }
          },
          required: ["title", "instruction", "story", "palette"]
        }
      }
    });

    try {
      const text = response.text || "{}";
      return JSON.parse(text);
    } catch {
      return { 
        title: `${subject} Adventure`, 
        instruction: "Color this subject with bright colors!", 
        story: `A wonderful day awaits ${subject}.`, 
        palette: [
          { name: "Red", hex: "#FF0000" },
          { name: "Blue", hex: "#0000FF" },
          { name: "Green", hex: "#008000" }
        ]
      };
    }
  });
};

/**
 * Generates a vibrant colored version of the subject to serve as reference or book cover.
 */
export const generateColoredReference = async (
  theme: Theme,
  ageTier: AgeTier,
  specificSubject: string,
  isCover: boolean = false
) => {
  const prompt = isCover 
    ? `A professional, stunning, colorful book cover for a children's book. Theme: ${theme}. Subject: ${specificSubject}. Vibrant colors, Canva style, artistic, high resolution.`
    : `A vibrant, colorful flat-illustration of ${specificSubject} for kids reference. White background.`;

  return withRetry(async () => {
    // Initializing a fresh instance to ensure we use the current API key
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: "1:1" } }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    return null;
  });
};
