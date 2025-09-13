import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';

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
            <CardHeader className="text-center">
                <CardTitle className="font-headline text-4xl md:text-5xl text-accent">Hi, I'm Study Buddy!</CardTitle>
                <CardDescription className="text-lg pt-2">
                    Your smart career mentor. Let's find the perfect path for you.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <p className="text-center text-muted-foreground">Begin your journey of self-discovery and find a career you'll love.</p>
            </CardContent>
            <CardFooter className="flex-col items-center justify-center gap-4">
                <Button onClick={onStart} size="lg" className="w-full sm:w-auto">
                    Start the Quiz
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    );
}
