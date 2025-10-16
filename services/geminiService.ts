import { GoogleGenAI } from "@google/genai";
import type { AnalysisResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

/**
 * Extracts a JSON object from a string, which may be wrapped in markdown.
 * @param text The string to extract JSON from.
 * @returns The extracted JSON object as a string.
 */
function extractJson(text: string): string {
    const match = text.match(/```json\n([\s\S]*?)\n```|({[\s\S]*})/);
    if (match && (match[1] || match[2])) {
        return (match[1] || match[2]).trim();
    }
    throw new Error('پاسخ دریافت شده از مدل در فرمت JSON معتبر نبود.');
}


export const analyzeNews = async (newsText: string): Promise<AnalysisResult> => {
  const prompt = `
    As an expert fact-checker using Google Search, your task is to analyze the provided news article.
    1. Use your search tool to find reliable sources and verify the information in the article.
    2. Determine if the article is 'REAL' or 'FAKE'.
    3. Provide a confidence score (0-100) for your verdict.
    4. Write a brief, clear explanation for your reasoning based on the search results. The explanation MUST be in the same language as the news article.
    5. You MUST mention that you used Google Search to verify the information.

    News Article:
    ---
    ${newsText}
    ---

    Return your entire response ONLY in a valid JSON object format, like this:
    \`\`\`json
    {
      "verdict": "REAL" | "FAKE",
      "confidence": number,
      "explanation": "string"
    }
    \`\`\`
    Do not add any text or markdown formatting before or after the JSON block.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-pro",
      contents: prompt,
      config: {
        tools: [{googleSearch: {}}],
        temperature: 0.1,
      },
    });

    const jsonText = extractJson(response.text);
    const result = JSON.parse(jsonText);

    // Basic validation
    if ( (result.verdict !== 'REAL' && result.verdict !== 'FAKE') || typeof result.confidence !== 'number' || typeof result.explanation !== 'string'
    ) {
      throw new Error('پاسخ دریافت شده از مدل شامل فیلدهای مورد نیاز نیست.');
    }

    return result as AnalysisResult;

  } catch (error) {
    console.error("Error calling Gemini API or parsing response:", error);
    if (error instanceof Error && error.message.includes('JSON')) {
        throw error;
    }
    throw new Error('در ارتباط با سرویس هوش مصنوعی مشکلی پیش آمد. لطفاً دوباره تلاش کنید.');
  }
};