
import { GoogleGenAI } from "@google/genai";

// Initialize Gemini API with API key from environment variable process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askAiForHelp = async (context: string, question?: string): Promise<string> => {
  try {
    // Generate content using the recommended gemini-3-flash-preview model for simple text tasks
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a friendly network assistant for a home Wi-Fi router. 
      The user is a beginner. Explain the following setting or answer the question in simple terms using Ukrainian language.
      Context: ${context}
      ${question ? `Question: ${question}` : 'Explain what this setting does and why it matters.'}`,
      config: {
        systemInstruction: "Speak clearly, use analogies like water pipes or roads, and avoid heavy jargon. Respond in Ukrainian.",
        temperature: 0.7,
      },
    });
    // Fix: Access response.text directly (getter property), as per Google GenAI SDK guidelines
    return response.text || "Вибачте, ШІ не зміг згенерувати відповідь.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Вибачте, сталася помилка при спробі зв'язатися з ШІ-помічником.";
  }
};
