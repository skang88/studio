
import PlatePixApp from '@/components/PlatePixApp';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === 'hero-food');

  return (
    <main className="min-h-screen bg-background">
      {/* Subtle background texture or gradient can be added here */}
      <div className="relative h-64 md:h-80 w-full mb-12 overflow-hidden shadow-inner">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover opacity-80"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
          <h2 className="text-3xl md:text-5xl font-headline font-bold text-primary-foreground drop-shadow-lg mb-2">
            Flavor is just a photo away.
          </h2>
          <p className="text-lg text-primary-foreground/90 font-medium drop-shadow-md max-w-lg">
            PlatePix uses advanced AI to recognize ingredients and craft custom recipes from your snapshots.
          </p>
        </div>
      </div>

      <PlatePixApp />

      <footer className="mt-20 py-12 border-t text-center text-muted-foreground bg-secondary/20">
        <div className="max-w-4xl mx-auto px-4">
          <h3 className="font-headline text-xl text-primary mb-2">PlatePix</h3>
          <p className="text-sm mb-4">Empowering your culinary journey with the magic of AI.</p>
          <div className="flex justify-center gap-6 text-sm">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms</a>
            <a href="#" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
