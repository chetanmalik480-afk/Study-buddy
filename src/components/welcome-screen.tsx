import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useAuth } from '@/hooks/use-auth';

const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" viewBox="0 0 48 48">
        <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"></path>
        <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"></path>
        <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"></path>
        <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.574l6.19,5.238C42.022,35.244,44,30.036,44,24C44,22.659,43.862,21.35,43.611,20.083z"></path>
    </svg>
);

export default function WelcomeScreen() {
    const welcomeImage = PlaceHolderImages.find(img => img.id === 'welcome-hero');
    const { signInWithGoogle, error } = useAuth();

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
                <p className="text-center text-muted-foreground">Sign up to begin your journey of self-discovery and find a career you'll love.</p>
            </CardContent>
            <CardFooter className="flex-col items-center justify-center gap-4">
                <Button onClick={signInWithGoogle} size="lg" className="w-full sm:w-auto">
                    <GoogleIcon />
                    Sign up with Google
                </Button>
                {error && <p className="text-sm text-destructive">{error}</p>}
            </CardFooter>
        </Card>
    );
}
