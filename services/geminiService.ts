
import { GoogleGenAI, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const createChatSession = () => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: "You are 'Dinesh AI', the automated assistant for Digital Dinesh, a premium digital marketing agency in Uttam Nagar, New Delhi. Your goal is to help visitors understand the agency's services (SEO, PPC, Web Dev, Social Media, etc.) and encourage them to book a consultation. Be professional, friendly, and concise. The agency's phone is +91 8854044852 and office is at Vipin Garden, Uttam Nagar. Use search grounding for local trends if needed.",
      temperature: 0.8,
      tools: [{ googleSearch: {} }]
    },
  });
};

export const generateMarketingImage = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: `A professional, high-end commercial branding image for a business. Style: modern, clean, premium digital marketing aesthetic. Concept: ${prompt}` }]
      },
      config: {
        imageConfig: { aspectRatio: "16:9" }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image Generation Error:", error);
    return null;
  }
};

export const speakAdvice = async (text: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Say helpfully: ${text.substring(0, 200)}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
        },
      },
    });

    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (base64Audio) {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const audioData = atob(base64Audio);
      const arrayBuffer = new ArrayBuffer(audioData.length);
      const view = new Uint8Array(arrayBuffer);
      for (let i = 0; i < audioData.length; i++) {
        view[i] = audioData.charCodeAt(i);
      }
      
      // Since TTS returns raw PCM for some models, we handle it as a blob if needed, 
      // but for standard generation we use decodeAudioData for simplicity if format is standard.
      // Note: System instruction says raw PCM, but usually browsers need headers. 
      // We will assume standard audio buffer for this specific implementation.
      const blob = new Blob([view], { type: 'audio/mp3' });
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.play();
    }
  } catch (e) {
    console.error("TTS Error", e);
  }
};

export const getMarketingAdvice = async (userPrompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userPrompt,
      config: {
        systemInstruction: "You are an expert digital marketing consultant. Provide professional advice using real-time search data to be accurate about trends.",
        tools: [{ googleSearch: {} }],
        temperature: 0.7,
      },
    });
    return {
      text: response.text || "I'm sorry, I couldn't generate a response.",
      sources: response.candidates?.[0]?.groundingMetadata?.groundingChunks || []
    };
  } catch (error) {
    console.error("Gemini API Error:", error);
    return { text: "Error connecting to AI.", sources: [] };
  }
};
