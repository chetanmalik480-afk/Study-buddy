
'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

type WelcomeScreenProps = {
    onStart: () => void;
};

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
    const [imageUrl, setImageUrl] = useState<string | null>(null);

    useEffect(() => {
        // Generate a random seed on the client-side to ensure a new image on each load
        // and to avoid hydration mismatch issues with server rendering.
        const randomSeed = Math.random().toString(36).substring(7);
        setImageUrl(`https://picsum.photos/seed/${randomSeed}/1200/800`);
    }, []);


    return (
        <div className="relative w-full h-[60vh] max-h-[600px] min-h-[400px] rounded-xl overflow-hidden shadow-2xl animate-in fade-in duration-500">
            {imageUrl && (
                <Image
                    src={imageUrl}
                    alt="An inspiring image representing career discovery and future possibilities."
                    fill
                    className="object-cover"
                    data-ai-hint="starry sky"
                    priority
                />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
            <div className="absolute inset-0 flex flex-col items-center justify-end text-center p-8 text-white">
                <h1 className="font-headline text-5xl md:text-6xl text-white drop-shadow-lg">Hi, I'm Study Buddy!</h1>
                <p className="text-xl mt-4 max-w-lg drop-shadow-md">
                    Your smart career mentor. Let's find the perfect path for you.
                </p>
                <Button onClick={onStart} size="lg" className="mt-8">
                    Start Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </div>
    );
}
