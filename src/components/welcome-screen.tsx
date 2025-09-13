import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';

type WelcomeScreenProps = {
  onStart: () => void;
};

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const welcomeImage = PlaceHolderImages.find(img => img.id === 'welcome-hero');

  return (
    <Card className="overflow-hidden border-2 shadow-lg animate-in fade-in duration-500">
      {welcomeImage && (
        <div className="aspect-video w-full overflow-hidden">
          <Image
            src={welcomeImage.imageUrl}
            alt={welcomeImage.description}
            width={1200}
            height={800}
            className="object-cover"
            data-ai-hint={welcomeImage.imageHint}
            priority
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-4xl md:text-5xl text-accent">Find Your True Calling</CardTitle>
        <CardDescription className="text-lg pt-2">
          Unsure about your career path? Our quick and insightful quiz uses AI to analyze your interests and personality, guiding you toward a fulfilling profession.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p>In just a few minutes, you'll uncover career suggestions tailored specifically to you. Let's begin your journey of self-discovery!</p>
      </CardContent>
      <CardFooter>
        <Button onClick={onStart} size="lg" className="w-full sm:w-auto">
          Begin Quiz
          <ArrowRight />
        </Button>
      </CardFooter>
    </Card>
  );
}
