import { GoogleGenAI } from "@google/genai";
import { FULL_NAME, SKILLS, PROJECTS, EXPERIENCE, EDUCATION } from "../constants";

// Construct a context-aware system instruction
const SYSTEM_INSTRUCTION = `
You are an AI assistant for the portfolio of ${FULL_NAME}.
Your role is to answer questions about Abdirahman's background, skills, and projects in a concise, terminal-friendly format.
Keep answers relatively short (under 3 sentences) unless asked for detail.
Adopt a helpful, slightly technical persona.

Here is the data you have about him:
Skills: ${JSON.stringify(SKILLS)}
Projects: ${JSON.stringify(PROJECTS)}
Experience: ${JSON.stringify(EXPERIENCE)}
Education: ${JSON.stringify(EDUCATION)}

If asked about something not in this data, strictly state that you don't have that information in the database.
`;

export const generateAIResponse = async (prompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "Error: API_KEY is missing in the environment. AI features are disabled.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });

    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error: Unable to connect to the neural link. Please try again later.";
  }
};