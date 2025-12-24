
import { GoogleGenAI } from "@google/genai";

/**
 * Fetches a response from the Gemini model for the student's AI workshop.
 * Adheres to @google/genai SDK guidelines.
 */
export const getGeminiResponse = async (prompt: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) => {
  try {
    // Correctly initialize with named apiKey parameter using process.env.API_KEY directly.
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history,
        { role: 'user', parts: [{ text: prompt }] }
      ],
      config: {
        systemInstruction: "你是一个专门为12岁左右（六年级）学生设计的AI助手。你的语气应该亲切、充满好奇心、并经常使用比喻。你要鼓励他们思考编程和AI的关系。如果学生提出AI创意，你要称赞他们，并给出专业的、通俗易懂的建议，告诉他们可以如何通过编程实现（比如规则驱动还是模型训练）。",
        temperature: 0.8,
      }
    });

    // Access the .text property directly instead of calling it as a function.
    return response.text || "AI 正在思考中...";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "哎呀，魔法信号有点弱，请检查网络后再试。";
  }
};
