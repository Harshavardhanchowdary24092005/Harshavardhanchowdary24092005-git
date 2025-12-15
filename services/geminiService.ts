import { GoogleGenAI } from "@google/genai";
import { Project } from "../types";

const apiKey = process.env.API_KEY || '';

// Initialize only if key exists to avoid runtime errors in strict environments, 
// though the prompt implies it's available.
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({ apiKey });
}

export const generateProjectInsights = async (projects: Project[]): Promise<string> => {
  if (!ai) {
    return "API Key is missing. Unable to generate insights.";
  }
  
  if (projects.length === 0) {
    return "No projects available to analyze. Add some projects to get started!";
  }

  const projectSummary = projects.map(p => 
    `- Project: "${p.name}", Owner: ${p.owner}, Status: ${p.status}`
  ).join('\n');

  const prompt = `
    Analyze the following team project list and provide a brief, professional summary of the team's workload. 
    Then, provide one specific, actionable tip for the team lead based on the status distribution.
    Keep the tone encouraging but concise (max 3 sentences).

    Projects:
    ${projectSummary}
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "Could not generate insights at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while fetching insights. Please try again.";
  }
};