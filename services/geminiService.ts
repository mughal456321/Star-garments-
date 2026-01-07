
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getStylingAdvice = async (userQuery: string, context: string = "") => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `User is asking for bridal fashion advice for men at "Star Garments".
      Context: ${context}
      User Query: ${userQuery}
      
      Provide a professional, sophisticated, and helpful response. Suggest colors, fabrics, and types of attire (Sherwanis, Suits, Tuxedos) based on the query.`,
      config: {
        temperature: 0.7,
        topP: 0.9,
        maxOutputTokens: 500,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm sorry, I'm having a bit of a fashion block. Please try again or visit our boutique.";
  }
};

export const getPersonalizedRecommendations = async (preferences: any) => {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `Based on these preferences: Occasion: ${preferences.occasion}, Theme: ${preferences.theme}, Budget: ${preferences.budget}.
        Provide 3 specific style directions for a groom. Use sophisticated fashion terminology.`,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    recommendations: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                title: { type: Type.STRING },
                                description: { type: Type.STRING },
                                items: { type: Type.ARRAY, items: { type: Type.STRING } }
                            },
                            required: ["title", "description", "items"]
                        }
                    }
                },
                required: ["recommendations"]
            }
        }
      });
      return JSON.parse(response.text);
    } catch (error) {
        console.error("Gemini Recommendations Error:", error);
        return { recommendations: [] };
    }
}
