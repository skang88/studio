'use server';
/**
 * @fileOverview A Genkit flow that refines a generated recipe based on user preferences.
 *
 * - refineGeneratedRecipe - A function that refines an existing recipe.
 * - RefineGeneratedRecipeInput - The input type for the refineGeneratedRecipe function.
 * - RefineGeneratedRecipeOutput - The return type for the refineGeneratedRecipe function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const RefineGeneratedRecipeInputSchema = z.object({
  originalRecipe: z.object({
    title: z.string().describe('The title of the original recipe.'),
    ingredients: z.array(z.string()).describe('A list of ingredients for the original recipe.'),
    instructions: z.array(z.string()).describe('A list of step-by-step instructions for the original recipe.'),
  }).describe('The original recipe to be refined.'),
  dietaryRestrictions: z.array(z.string()).optional().describe('Optional dietary restrictions (e.g., "vegetarian", "gluten-free", "vegan").'),
  cuisineStyle: z.string().optional().describe('Optional preferred cuisine style (e.g., "Italian", "Mexican", "Asian").'),
  servingSize: z.number().optional().describe('Optional adjusted serving size for the recipe.'),
});
export type RefineGeneratedRecipeInput = z.infer<typeof RefineGeneratedRecipeInputSchema>;

const RefineGeneratedRecipeOutputSchema = z.object({
  title: z.string().describe('The title of the refined recipe.'),
  ingredients: z.array(z.string()).describe('A list of ingredients for the refined recipe.'),
  instructions: z.array(z.string()).describe('A list of step-by-step instructions for the refined recipe.'),
  notes: z.string().optional().describe('Any additional notes about the refined recipe, e.g., how it was modified.'),
});
export type RefineGeneratedRecipeOutput = z.infer<typeof RefineGeneratedRecipeOutputSchema>;

export async function refineGeneratedRecipe(input: RefineGeneratedRecipeInput): Promise<RefineGeneratedRecipeOutput> {
  return refineGeneratedRecipeFlow(input);
}

const refineGeneratedRecipePrompt = ai.definePrompt({
  name: 'refineGeneratedRecipePrompt',
  input: { schema: RefineGeneratedRecipeInputSchema },
  output: { schema: RefineGeneratedRecipeOutputSchema },
  prompt: `You are an expert chef and recipe refiner.

Refine the following recipe based on the user's preferences. Maintain a clear and easy-to-read format for ingredients and instructions.

Original Recipe Title: {{{originalRecipe.title}}}
Original Ingredients:
{{#each originalRecipe.ingredients}}- {{{this}}}
{{/each}}
Original Instructions:
{{#each originalRecipe.instructions}}- {{{this}}}
{{/each}}

{{#if dietaryRestrictions}}Dietary Restrictions: {{#each dietaryRestrictions}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
{{/if}}
{{#if cuisineStyle}}Preferred Cuisine Style: {{{cuisineStyle}}}
{{/if}}
{{#if servingSize}}Adjusted Serving Size: {{{servingSize}}}
{{/if}}

Generate the refined recipe. If any preference cannot be accommodated, explain why in the 'notes' field.`,
});

const refineGeneratedRecipeFlow = ai.defineFlow(
  {
    name: 'refineGeneratedRecipeFlow',
    inputSchema: RefineGeneratedRecipeInputSchema,
    outputSchema: RefineGeneratedRecipeOutputSchema,
  },
  async (input) => {
    const { output } = await refineGeneratedRecipePrompt(input);
    return output!;
  }
);
