
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { ChefHat, ListChecks, Settings2, Sparkles, User, UtensilsCrossed } from 'lucide-react';
import { GenerateRecipeFromIngredientsOutput } from '@/ai/flows/generate-recipe-from-ingredients-flow';

interface RecipeDisplayProps {
  recipe: GenerateRecipeFromIngredientsOutput;
  onRefine: (refinements: { dietary?: string; style?: string; servings?: number }) => void;
  isLoading?: boolean;
}

export function RecipeDisplay({ recipe, onRefine, isLoading }: RecipeDisplayProps) {
  const [dietary, setDietary] = useState('');
  const [style, setStyle] = useState('');
  const [servings, setServings] = useState(2);

  return (
    <div className="grid gap-8 animate-fade-in pb-12">
      <Card className="overflow-hidden border-t-8 border-t-primary">
        <CardHeader className="bg-secondary/20 py-10 text-center">
          <CardTitle className="text-4xl font-headline text-primary mb-2">
            {recipe.recipeName}
          </CardTitle>
          <div className="flex items-center justify-center gap-4 text-muted-foreground">
            <span className="flex items-center gap-1"><User className="h-4 w-4" /> {servings} Servings</span>
          </div>
        </CardHeader>
        <CardContent className="p-8">
          <div className="grid md:grid-cols-5 gap-8">
            <div className="md:col-span-2 space-y-6">
              <div>
                <h3 className="text-2xl font-headline flex items-center gap-2 mb-4 border-b pb-2">
                  <ListChecks className="h-5 w-5 text-primary" />
                  Ingredients
                </h3>
                <ul className="space-y-3">
                  {recipe.ingredientsList.map((item, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-primary font-bold">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="md:col-span-3 space-y-6">
              <div>
                <h3 className="text-2xl font-headline flex items-center gap-2 mb-4 border-b pb-2">
                  <UtensilsCrossed className="h-5 w-5 text-primary" />
                  Instructions
                </h3>
                <ol className="space-y-6">
                  {recipe.instructions.map((step, idx) => (
                    <li key={idx} className="flex gap-4">
                      <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-bold text-sm">
                        {idx + 1}
                      </span>
                      <p className="pt-1 leading-relaxed text-lg">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-secondary/10 border-dashed">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings2 className="h-5 w-5 text-primary" />
            Refine & Customize
          </CardTitle>
        </CardHeader>
        <CardContent className="grid gap-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dietary">Dietary Restrictions</Label>
              <Input
                id="dietary"
                placeholder="e.g., Vegan, Gluten-free"
                value={dietary}
                onChange={(e) => setDietary(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="style">Cuisine Style</Label>
              <Input
                id="style"
                placeholder="e.g., Spicy, Mediterranean"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="servings">Servings</Label>
            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setServings(Math.max(1, servings - 1))}
              >
                -
              </Button>
              <span className="text-xl font-bold w-8 text-center">{servings}</span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setServings(servings + 1)}
              >
                +
              </Button>
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button
            className="w-full gap-2"
            onClick={() => onRefine({ dietary, style, servings })}
            disabled={isLoading}
          >
            {isLoading ? (
              <Sparkles className="h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="h-4 w-4" />
            )}
            {isLoading ? 'Refining...' : 'Apply Adjustments'}
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
