// -------------------------------------------------------------------- Packages
import { z } from "zod";

// -------------------------------------------------------------------- Zod
const OllamaResponseSchema = z.object({
  response: z.string(),
});

const DishesSchema = z.object({
  dishes: z.array(z.string()),
});

export type DishesType = z.infer<typeof DishesSchema>;

// ----- Get recipe from AI function
export async function getApiRes(ingredients: string[]): Promise<DishesType> {
  const res = await fetch("http://localhost:11434/api/generate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "qwen2.5:latest",
      prompt: `Return one JSON object with a key called dishes containing an array of one dish name that can be made from 
      ${ingredients}. if any of the ${ingredients} are not suitable for cooking only return the "ingredients are not suitable for cooking" message.`,
      stream: false,
      format: "json",
    }),
  });
  console.log(res);
  if (!res.ok) {
    throw new Error(`HTTP Error, status: ${res.status}`);
  }

  const raw: unknown = await res.json();
  const ollamaData = OllamaResponseSchema.safeParse(raw);

  console.log(ollamaData);
  if (!ollamaData.success) {
    throw new Error(`An Error ocurred , ${ollamaData.error}`);
  }

  const parsedJSON = JSON.parse(ollamaData.data.response);
  const validData = DishesSchema.safeParse(parsedJSON);

  if (!validData.success) {
    throw new Error(`An Error ocurred , ${validData.error}`);
  }

  console.log(parsedJSON);
  return parsedJSON;
}
