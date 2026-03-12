'use server';
/**
 * @fileOverview A Genkit flow for generating a detailed recipe based on a list of ingredients,
 * optional cuisine style, and dietary restrictions.
 *
 * - generateRecipeFromIngredients - A function that handles the recipe generation process.
 * - GenerateRecipeFromIngredientsInput - The input type for the generateRecipeFromIngredients function.
 * - GenerateRecipeFromIngredientsOutput - The return type for the generateRecipeFromIngredients function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRecipeFromIngredientsInputSchema = z.object({
  ingredients: z
    .array(z.string())
    .describe('A list of ingredients to base the recipe on.'),
  cuisineStyle: z
    .string()
    .optional()
    .describe('An optional preferred cuisine style for the recipe.'),
  dietaryRestrictions: z
    .string()
    .optional()
    .describe('Optional dietary restrictions to consider for the recipe.'),
});
export type GenerateRecipeFromIngredientsInput = z.infer<
  typeof GenerateRecipeFromIngredientsInputSchema
>;

const GenerateRecipeFromIngredientsOutputSchema = z.object({
  recipeName: z.string().describe('The name of the generated recipe.'),
  ingredientsList: z
    .array(z.string())
    .describe('A detailed list of ingredients with quantities.'),
  instructions: z
    .array(z.string())
    .describe('Step-by-step cooking instructions for the recipe.'),
});
export type GenerateRecipeFromIngredientsOutput = z.infer<
  typeof GenerateRecipeFromIngredientsOutputSchema
>;

export async function generateRecipeFromIngredients(
  input: GenerateRecipeFromIngredientsInput
): Promise<GenerateRecipeFromIngredientsOutput> {
  return generateRecipeFromIngredientsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRecipeFromIngredientsPrompt',
  input: {schema: GenerateRecipeFromIngredientsInputSchema},
  output: {schema: GenerateRecipeFromIngredientsOutputSchema},
  prompt: `You are an expert chef specializing in creating delicious and easy-to-follow recipes.

Based on the following ingredients, generate a complete recipe with a detailed ingredients list and step-by-step instructions.

Ingredients:
{{#each ingredients}}
- {{{this}}}
{{/each}}

{{#if cuisineStyle}}
Cuisine Style: {{{cuisineStyle}}}
{{/if}}

{{#if dietaryRestrictions}}
Dietary Restrictions: {{{dietaryRestrictions}}}
{{/if}}

Please provide:
1. A catchy recipe name.
2. A detailed list of all ingredients with exact quantities (e.g., "1 cup of flour", "2 large eggs").
3. Clear, numbered step-by-step cooking instructions.

Ensure the output is valid JSON according to the provided schema.
`,
});

const generateRecipeFromIngredientsFlow = ai.defineFlow(
  {
    name: 'generateRecipeFromIngredientsFlow',
    inputSchema: GenerateRecipeFromIngredientsInputSchema,
    outputSchema: GenerateRecipeFromIngredientsOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
