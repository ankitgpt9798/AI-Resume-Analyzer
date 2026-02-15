import { GoogleGenAI } from "@google/genai";


 const api_key="AIzaSyA6Jl52-PJfNXHIczc4R7KISS8yAGf7WyA";
 const ai=new GoogleGenAI({apiKey:api_key});

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: "Explain how AI works in a few words",
  });
  console.log(response.text);
}

await main();