
import { GoogleGenAI } from "@google/genai";
import { Genre } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
    throw new Error("API_KEY environment variable is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function generateStory(topic: string, genre: Genre): Promise<string> {
  if (!topic.trim()) {
    throw new Error("Topic cannot be empty.");
  }
  
  const prompt = `
    Write a short, compelling ${genre} story based on the following topic: "${topic}".
    The story should be approximately 300-400 words.
    It must have a clear beginning, a rising action, a climax, and a resolution.
    Ensure the tone and elements are consistent with the ${genre} genre.
    Format the story into paragraphs for readability.
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });
    
    if (response.text) {
        return response.text;
    } else {
        throw new Error("Received an empty response from the AI.");
    }
  } catch (error) {
    console.error("Error generating story with Gemini API:", error);
    throw new Error("The AI failed to generate a story. This could be due to a content safety block or an API issue.");
  }
}
