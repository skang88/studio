'use server';
/**
 * @fileOverview An AI agent that identifies key ingredients and potential dish types from a food photo.
 *
 * - identifyIngredientsFromPhoto - A function that handles the ingredient identification process.
 * - IdentifyIngredientsFromPhotoInput - The input type for the identifyIngredientsFromPhoto function.
 * - IdentifyIngredientsFromPhotoOutput - The return type for the identifyIngredientsFromPhoto function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const IdentifyIngredientsFromPhotoInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of food, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type IdentifyIngredientsFromPhotoInput = z.infer<typeof IdentifyIngredientsFromPhotoInputSchema>;

const IdentifyIngredientsFromPhotoOutputSchema = z.object({
  ingredients: z.array(z.string()).describe('A list of key ingredients identified in the photo.').min(1),
  dishTypes: z.array(z.string()).describe('A list of potential dish types or cuisines identified in the photo.').min(1),
});
export type IdentifyIngredientsFromPhotoOutput = z.infer<typeof IdentifyIngredientsFromPhotoOutputSchema>;

export async function identifyIngredientsFromPhoto(input: IdentifyIngredientsFromPhotoInput): Promise<IdentifyIngredientsFromPhotoOutput> {
  return identifyIngredientsFromPhotoFlow(input);
}

const identifyIngredientsFromPhotoPrompt = ai.definePrompt({
  name: 'identifyIngredientsFromPhotoPrompt',
  input: { schema: IdentifyIngredientsFromPhotoInputSchema },
  output: { schema: IdentifyIngredientsFromPhotoOutputSchema },
  prompt: `You are an expert culinary AI. Your task is to analyze the provided food photo and identify the key ingredients present and potential dish types or cuisines. Provide your output in a structured JSON format as described by the output schema.

Photo: {{media url=photoDataUri}}`,
});

const identifyIngredientsFromPhotoFlow = ai.defineFlow(
  {
    name: 'identifyIngredientsFromPhotoFlow',
    inputSchema: IdentifyIngredientsFromPhotoInputSchema,
    outputSchema: IdentifyIngredientsFromPhotoOutputSchema,
  },
  async (input) => {
    const { output } = await identifyIngredientsFromPhotoPrompt(input);
    if (!output) {
      throw new Error('Failed to identify ingredients and dish types from the photo.');
    }
    return output;
  }
);
