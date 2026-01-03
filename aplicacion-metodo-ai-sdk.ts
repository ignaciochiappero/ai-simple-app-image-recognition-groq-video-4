import { streamText } from "ai";
import { createOpenAICompatible } from "@ai-sdk/openai-compatible";
import "dotenv/config";
import { analizadorLocalImagen } from "./analizadorLocalImagen";

// Crear un cliente OpenAI-compatible apuntando a Groq
const groq = createOpenAICompatible({
    
  name: "groq",
  baseURL: "https://api.groq.com/openai/v1",
  apiKey: process.env.GROQ_API_KEY,
});

async function main() {
  const imageUrlOnLine = "https://dinosaurland.es/wp-content/uploads/elementor/thumbs/dinosaurio-dilophosaurio-dinosaurland-r1n5kl3d0hoxzyfh48jq2li114xjxmj0g5g6jkao74.jpg";

  const imageUrlLocal = "C:\\Users\\IgnacioChiappero\\Pictures\\FONDOS\\thumb-1920-1361761.jpeg";

  const imageUrl = analizadorLocalImagen(imageUrlLocal);

  const mensajito = await streamText({
    model: groq("meta-llama/llama-4-scout-17b-16e-instruct"),
    messages: [
      {
        role: "user",
        content: [
          {
            type: "text",
            text: "Que hay en esta imagen? explicarme detalladamente",
          },
          {
            type: "image",
            image: imageUrl, 
          },
        ],
      },
    ],
  });

  for await (const respuestaStreaming of mensajito.textStream) {
    process.stdout.write(respuestaStreaming);
  }
  console.log();
}

main();
