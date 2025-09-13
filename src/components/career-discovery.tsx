import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';

type CareerDiscoveryProps = {
    onStartQuiz: () => void;
    userName?: string;
};

export default function CareerDiscovery({ onStartQuiz, userName }: CareerDiscoveryProps) {
    return (
        <Card className="w-full shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
            <CardHeader>
                <CardTitle className="text-3xl font-headline text-accent">
                    Welcome, {userName || 'Explorer'}!
                </CardTitle>
                <CardDescription>You're one step away from discovering your ideal career path.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <p>
                    Based on your profile, we have a good starting point. To give you the most accurate and personalized recommendation, we suggest taking a short quiz.
                </p>
                <p className="text-muted-foreground">
                    This quiz helps us understand your preferences, strengths, and working style. It's optional, but highly recommended for the best results.
                </p>
            </CardContent>
            <CardFooter>
                <Button onClick={onStartQuiz} className="ml-auto">
                    Take the Quiz
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    );
}
