
'use client';

import React, { useState } from 'react';
import { ImageUploader } from './ImageUploader';
import { IngredientSelector } from './IngredientSelector';
import { RecipeDisplay } from './RecipeDisplay';
import { identifyIngredientsFromPhoto, IdentifyIngredientsFromPhotoOutput } from '@/ai/flows/identify-ingredients-from-photo';
import { generateRecipeFromIngredients, GenerateRecipeFromIngredientsOutput } from '@/ai/flows/generate-recipe-from-ingredients-flow';
import { refineGeneratedRecipe } from '@/ai/flows/refine-generated-recipe-flow';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { ChevronLeft, RefreshCcw } from 'lucide-react';

type Step = 'upload' | 'ingredients' | 'recipe';

export default function PlatePixApp() {
  const [step, setStep] = useState<Step>('upload');
  const [loading, setLoading] = useState(false);
  const [identifiedData, setIdentifiedData] = useState<IdentifyIngredientsFromPhotoOutput | null>(null);
  const [recipe, setRecipe] = useState<GenerateRecipeFromIngredientsOutput | null>(null);
  const { toast } = useToast();

  const handleImageCaptured = async (dataUri: string) => {
    setLoading(true);
    try {
      const result = await identifyIngredientsFromPhoto({ photoDataUri: dataUri });
      setIdentifiedData(result);
      setStep('ingredients');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to analyze photo. Please try another one.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateRecipe = async (ingredients: string[], cuisineStyle?: string) => {
    setLoading(true);
    try {
      const result = await generateRecipeFromIngredients({
        ingredients,
        cuisineStyle,
      });
      setRecipe(result);
      setStep('recipe');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to generate recipe. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRefine = async (refinements: { dietary?: string; style?: string; servings?: number }) => {
    if (!recipe) return;
    setLoading(true);
    try {
      const result = await refineGeneratedRecipe({
        originalRecipe: {
          title: recipe.recipeName,
          ingredients: recipe.ingredientsList,
          instructions: recipe.instructions,
        },
        dietaryRestrictions: refinements.dietary ? [refinements.dietary] : undefined,
        cuisineStyle: refinements.style,
        servingSize: refinements.servings,
      });
      setRecipe({
        recipeName: result.title,
        ingredientsList: result.ingredients,
        instructions: result.instructions,
      });
      toast({
        title: 'Recipe Updated!',
        description: 'We have tailored the recipe to your preferences.',
      });
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to refine recipe.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setStep('upload');
    setIdentifiedData(null);
    setRecipe(null);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-headline font-bold text-primary">PlatePix</h1>
          <p className="text-muted-foreground">Turn photos into culinary masterpieces</p>
        </div>
        {step !== 'upload' && (
          <Button variant="ghost" size="sm" onClick={reset} className="gap-2">
            <RefreshCcw className="h-4 w-4" />
            Start Over
          </Button>
        )}
      </div>

      {step === 'upload' && (
        <ImageUploader onImageCaptured={handleImageCaptured} isLoading={loading} />
      )}

      {step === 'ingredients' && identifiedData && (
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => setStep('upload')} className="gap-2 -ml-2">
            <ChevronLeft className="h-4 w-4" />
            Change Photo
          </Button>
          <IngredientSelector
            ingredients={identifiedData.ingredients}
            dishTypes={identifiedData.dishTypes}
            onGenerateRecipe={handleGenerateRecipe}
            isLoading={loading}
          />
        </div>
      )}

      {step === 'recipe' && recipe && (
        <div className="space-y-6">
          <Button variant="ghost" onClick={() => setStep('ingredients')} className="gap-2 -ml-2">
            <ChevronLeft className="h-4 w-4" />
            Back to Ingredients
          </Button>
          <RecipeDisplay
            recipe={recipe}
            onRefine={handleRefine}
            isLoading={loading}
          />
        </div>
      )}
    </div>
  );
}
