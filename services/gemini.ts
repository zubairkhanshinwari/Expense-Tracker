import { GoogleGenAI } from "@google/genai";
import { Transaction, Category } from "../types";

export const GeminiService = {
  analyzeFinances: async (transactions: Transaction[], categories: Category[], query: string): Promise<string> => {
    if (!process.env.API_KEY) {
      return "API Key is missing. Please configure the environment.";
    }

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const model = 'gemini-2.5-flash';

      const transactionSummary = transactions.map(t => {
          const cat = categories.find(c => c.id === t.categoryId)?.name || 'Unknown';
          return `${t.date}: ${t.type.toUpperCase()} - ${t.amount} (${cat}) - ${t.note}`;
      }).join('\n');

      const prompt = `
        You are a financial advisor assistant. Analyze the following transaction history and answer the user's question.
        Keep the answer concise, helpful, and friendly.

        Data:
        ${transactionSummary}

        User Question: ${query}
      `;

      const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
      });

      return response.text || "I couldn't generate an analysis at this time.";
    } catch (error) {
      console.error("Gemini API Error:", error);
      return "Sorry, I encountered an error while analyzing your data.";
    }
  }
};
