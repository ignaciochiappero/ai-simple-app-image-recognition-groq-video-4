import * as fs from "fs";
import * as path from "path";

export function analizadorLocalImagen(imagePath: string): string {
  // Leer la imagen local
  const imageBuffer = fs.readFileSync(imagePath);

//   console.log("Image Buffer >>>>>> " + imageBuffer);

  const base64Image = imageBuffer.toString("base64");
    //  console.log("Base 64 >>>>>> " + base64Image);

  // Obtener la extensión para determinar el tipo MIME
  const ext = path.extname(imagePath).toLowerCase();

//   console.log("EXT >>>>>> " + ext);
  const mimeType = ext === ".png" ? "image/png" : "image/jpeg";

//    console.log("mimeType >>>>>> " + mimeType);

  return `data:${mimeType};base64,${base64Image}`;
}
