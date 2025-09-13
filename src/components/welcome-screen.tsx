
'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

type WelcomeScreenProps = {
    onStart: () => void;
};

export default function WelcomeScreen({ onStart }: WelcomeScreenProps) {
    return (
        <Card className="w-full shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
            <CardHeader className="items-center text-center p-8">
                <CardTitle className="font-headline text-5xl text-primary">Hi, I'm Study Buddy!</CardTitle>
                <CardDescription className="text-xl mt-4 max-w-lg">
                    Your smart career mentor. Let's find the perfect path for you.
                </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center p-8">
                <Button onClick={onStart} size="lg">
                    Start Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </CardContent>
        </Card>
    );
}
