import { Groq } from 'groq-sdk';
import 'dotenv/config';
import { analizadorLocalImagen } from './analizadorLocalImagen';

const groq = new Groq();
async function main() {


  const imagenLocal = "C:\\Users\\IgnacioChiappero\\Pictures\\FONDOS\\thumb-1920-1361761.jpeg";
  
  const imagenLocalTransformada = analizadorLocalImagen(imagenLocal) 
  const imagenOnline = "https://i.blogs.es/4540b1/1-super-mario-bros-trailer-2/450_1000.jpeg"

  const chatCompletion = await groq.chat.completions.create({
    "messages": [
      {
        "role": "user",
        "content": [
          {
            "type": "text",
            "text": "Qué es lo que estás viendo detalladamente en la imagen?"
          },
          {
            "type": "image_url",
            "image_url": {
              "url": imagenOnline
            }
          }
        ]
      }
    ],
    "model": "meta-llama/llama-4-scout-17b-16e-instruct",
    "temperature": 1,
    "max_completion_tokens": 1024,
    "top_p": 1,
    "stream": false,
    "stop": null
  });

   console.log(chatCompletion.choices[0].message.content);
}

main();