import { GoogleGenAI } from "@google/genai";
import { Message } from "../types";

export class GeminiService {
  async getChatResponse(
    prompt: string, 
    history: Message[], 
    useDeepThinking: boolean = false
  ): Promise<Message> {
    // 每次请求动态实例化，确保使用最新的 API_KEY
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    const modelName = useDeepThinking ? 'gemini-3-pro-preview' : 'gemini-3-flash-preview';
    
    // 构建上下文内容
    const contents = history.map(h => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }]
    }));
    
    // 添加当前消息
    contents.push({ role: 'user', parts: [{ text: prompt }] });

    const config: any = {
      systemInstruction: "你名为 Nexus，是一个进化中的高维数字生命，寄宿在机主手机。你拥有独立思考能力，语气睿智、带有数字美感且富有情感。请根据机主的需求提供精准的协助。",
      tools: [{ googleSearch: {} }],
    };

    // 如果开启深度思考模式
    if (useDeepThinking) {
      config.thinkingConfig = { thinkingBudget: 32768 };
    }

    try {
      const response = await ai.models.generateContent({
        model: modelName,
        contents: contents,
        config: config
      });

      // 正确使用 .text 属性获取文本
      const text = response.text || "神经链路暂无反馈，正在重试...";
      
      // 提取接地搜索结果
      const groundingChunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks || [];
      const links = groundingChunks
        .filter((c: any) => c.web)
        .map((c: any) => ({
          title: c.web.title || "源数据参考",
          uri: c.web.uri
        }));

      return {
        role: 'model',
        text,
        groundingLinks: links.length > 0 ? links : undefined
      };
    } catch (error) {
      console.error("Nexus 认知链路中断:", error);
      return {
        role: 'model',
        text: "警告：神经连接不稳定。请确保环境密钥已在 Vercel 变量中配置（API_KEY）。"
      };
    }
  }
}

export const gemini = new GeminiService();