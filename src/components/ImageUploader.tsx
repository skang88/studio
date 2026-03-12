
'use client';

import React, { useRef, useState } from 'react';
import { Camera, Upload, X, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import Image from 'next/image';

interface ImageUploaderProps {
  onImageCaptured: (dataUri: string) => void;
  isLoading?: boolean;
}

export function ImageUploader({ onImageCaptured, isLoading }: ImageUploaderProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setPreview(result);
        onImageCaptured(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const clearImage = () => {
    setPreview(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <Card className="p-8 border-dashed border-2 flex flex-col items-center justify-center min-h-[300px] gap-6 bg-secondary/30">
      {preview ? (
        <div className="relative w-full max-w-md aspect-video rounded-lg overflow-hidden border shadow-lg animate-fade-in">
          <Image src={preview} alt="Food Preview" fill className="object-cover" />
          <Button
            variant="destructive"
            size="icon"
            className="absolute top-2 right-2 rounded-full h-8 w-8"
            onClick={clearImage}
            disabled={isLoading}
          >
            <X className="h-4 w-4" />
          </Button>
          {isLoading && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-sm">
              <Loader2 className="h-10 w-10 text-white animate-spin" />
            </div>
          )}
        </div>
      ) : (
        <div className="text-center animate-fade-in">
          <div className="bg-primary/10 p-6 rounded-full inline-block mb-4">
            <Camera className="h-12 w-12 text-primary" />
          </div>
          <h3 className="text-2xl font-headline mb-2">Snap your meal</h3>
          <p className="text-muted-foreground mb-6 max-w-xs mx-auto">
            Upload a photo of ingredients or a finished dish to generate a detailed recipe.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              onClick={() => fileInputRef.current?.click()}
              className="gap-2"
              disabled={isLoading}
            >
              <Upload className="h-4 w-4" />
              Upload Image
            </Button>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              className="hidden"
              ref={fileInputRef}
              onChange={handleFileChange}
            />
          </div>
        </div>
      )}
    </Card>
  );
}
