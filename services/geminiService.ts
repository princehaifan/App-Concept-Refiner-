
import { GoogleGenAI } from "@google/genai";
import type { AppIdea } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const buildPrompt = (idea: AppIdea): string => {
  return `
    You are a world-class product development consultant helping an entrepreneur refine their app concept. 
    Your task is to take their initial thoughts and transform them into a comprehensive and professional app description that can serve as a foundation for development planning.
    
    Analyze the user's input provided below and generate a polished, well-structured document.
    Organize your response into the same four sections: "Problem Statement", "Core Features", "User Experience", and "Technical Considerations".
    For each section, expand on the user's ideas, add clarifying details, suggest improvements, and ensure the language is clear, concise, and compelling. 
    Think about the "why" behind each feature and how it contributes to solving the user's problem.
    
    Here is the user's initial app idea:
    
    ---
    
    **Problem Statement:**
    ${idea.problemStatement}
    
    **Core Features:**
    ${idea.coreFeatures}
    
    **User Experience:**
    ${idea.userExperience}
    
    **Technical Considerations:**
    ${idea.technicalConsiderations}
    
    ---
    
    Now, provide the refined and comprehensive app description.
  `;
};

export const generateAppDescription = async (idea: AppIdea): Promise<string> => {
  try {
    const prompt = buildPrompt(idea);
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    if (error instanceof Error) {
        return Promise.reject(new Error(`Failed to generate description: ${error.message}`));
    }
    return Promise.reject(new Error("An unknown error occurred while contacting the AI service."));
  }
};
