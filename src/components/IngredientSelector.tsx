
'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, X, Utensils, ChefHat } from 'lucide-react';

interface IngredientSelectorProps {
  ingredients: string[];
  dishTypes: string[];
  onGenerateRecipe: (selectedIngredients: string[], cuisine?: string) => void;
  isLoading?: boolean;
}

export function IngredientSelector({
  ingredients: initialIngredients,
  dishTypes,
  onGenerateRecipe,
  isLoading
}: IngredientSelectorProps) {
  const [ingredients, setIngredients] = useState<string[]>(initialIngredients);
  const [newIngredient, setNewIngredient] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState<string>(dishTypes[0] || '');

  const addIngredient = () => {
    if (newIngredient.trim() && !ingredients.includes(newIngredient.trim())) {
      setIngredients([...ingredients, newIngredient.trim()]);
      setNewIngredient('');
    }
  };

  const removeIngredient = (idx: number) => {
    setIngredients(ingredients.filter((_, i) => i !== idx));
  };

  return (
    <div className="grid gap-6 animate-fade-in">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Utensils className="h-5 w-5 text-primary" />
            Identified Ingredients
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-6">
            {ingredients.map((ing, idx) => (
              <Badge key={idx} variant="secondary" className="pl-3 pr-1 py-1 text-sm flex items-center gap-1 group">
                {ing}
                <button
                  onClick={() => removeIngredient(idx)}
                  className="hover:bg-destructive/20 rounded-full p-0.5 transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="Add more ingredients..."
              value={newIngredient}
              onChange={(e) => setNewIngredient(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addIngredient()}
            />
            <Button variant="outline" size="icon" onClick={addIngredient}>
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ChefHat className="h-5 w-5 text-primary" />
            Suggest Cuisine Style
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3 mb-6">
            {dishTypes.map((type) => (
              <Button
                key={type}
                variant={selectedCuisine === type ? 'default' : 'outline'}
                onClick={() => setSelectedCuisine(type)}
                className="rounded-full"
              >
                {type}
              </Button>
            ))}
          </div>
          <Button
            className="w-full h-12 text-lg font-headline"
            onClick={() => onGenerateRecipe(ingredients, selectedCuisine)}
            disabled={isLoading || ingredients.length === 0}
          >
            {isLoading ? 'Creating Magic...' : 'Generate Recipe'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
