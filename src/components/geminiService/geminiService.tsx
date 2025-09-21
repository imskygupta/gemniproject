// src/geminiService.ts
import { GoogleGenerativeAI } from '@google/generative-ai';

// Access your API key securely
const API_KEY = "ADD YOURS ";

if (!API_KEY) {
  console.error("Gemini API Key is not set. Please set VITE_GEMINI_API_KEY in your .env file.");
}

const genAI = new GoogleGenerativeAI(API_KEY as string);

export async function generateContent(prompt: string) {
  try {
    // Change the model to a currently available one
    // "gemini-2.5-flash" is a good choice for fast text generation
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    return text;
  } catch (error) {
    console.error("Error generating content from Gemini API:", error);
    return "Sorry, I encountered an error. Please try again.";
  }
}