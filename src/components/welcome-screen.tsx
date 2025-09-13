
'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem } from '@/components/ui/carousel';
import Autoplay from "embla-carousel-autoplay";


type WelcomeScreenProps = {
    onStart: () => void;
};

const welcomeImages = [
    { src: 'https://picsum.photos/seed/welcome1/1200/800', hint: 'starry sky' },
    { src: 'https://picsum.photos/seed/welcome2/1200/800', hint: 'mountain sunrise' },
    { src: 'https://picsum.photos/seed/welcome3/1200/800', hint: 'library books' },
    { src: 'https://picsum.photos/seed/welcome4/1200/800', hint: 'person thinking' },
];

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
    const plugin = useRef(
      Autoplay({ delay: 3000, stopOnInteraction: false, stopOnMouseEnter: true })
    );

    return (
        <div className="relative w-full h-[60vh] max-h-[600px] min-h-[400px] rounded-xl overflow-hidden shadow-2xl animate-in fade-in duration-500">
            <Carousel
                opts={{ loop: true }}
                plugins={[plugin.current]}
                className="w-full h-full"
            >
                <CarouselContent>
                    {welcomeImages.map((image, index) => (
                        <CarouselItem key={index}>
                            <div className="w-full h-[60vh] max-h-[600px] min-h-[400px] relative">
                                <Image
                                    src={image.src}
                                    alt="An inspiring image representing career discovery and future possibilities."
                                    fill
                                    className="object-cover"
                                    data-ai-hint={image.hint}
                                    priority={index === 0}
                                />
                            </div>
                        </CarouselItem>
                    ))}
                </CarouselContent>
            </Carousel>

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
