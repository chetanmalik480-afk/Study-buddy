import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { careerData } from '@/lib/career-data';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

type CareerDiscoveryProps = {
    onStartQuiz: () => void;
    onSkipQuiz: () => void;
    userName?: string;
    userInterest?: string;
};

export default function CareerDiscovery({ onStartQuiz, onSkipQuiz, userName, userInterest }: CareerDiscoveryProps) {
    const interestInfo = careerData.find(c => c.id === userInterest);

    return (
        <Card className="w-full shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
            <CardHeader>
                <CardTitle className="text-3xl font-headline text-accent">
                    Hey, {userName || 'Explorer'}! Ready to explore the world of {interestInfo?.title || 'your interest'}?
                </CardTitle>
                <CardDescription>
                    Based on your interest in {interestInfo?.title || 'your chosen field'}, here are some things to get excited about.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {interestInfo && (
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Potential Career Paths (Click to learn more)</h3>
                            <div className="flex flex-wrap gap-2">
                                {interestInfo.exampleCareers.map(career => (
                                    <Dialog key={career.title}>
                                        <DialogTrigger asChild>
                                            <Badge variant="secondary" className="cursor-pointer hover:bg-primary/20">{career.title}</Badge>
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle className="font-headline text-2xl text-accent">{career.title}</DialogTitle>
                                                <DialogDescription className="pt-2">
                                                    {career.description}
                                                </DialogDescription>
                                            </DialogHeader>
                                        </DialogContent>
                                    </Dialog>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Benefits of this Field</h3>
                            <ul className="space-y-2">
                                {interestInfo.benefits.slice(0, 2).map((benefit, index) => (
                                    <li key={index} className="flex items-start">
                                        <CheckCircle2 className="h-5 w-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                                        <span>{benefit}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                )}
                 <div>
                    <p className="text-muted-foreground mt-4">
                        Take our fun, short personality test for a personalized recommendation, or get a suggestion based on your profile now.
                    </p>
                </div>
            </CardContent>
            <CardFooter className="flex-col sm:flex-row justify-end gap-2">
                 <Button onClick={onSkipQuiz} variant="secondary">
                    Get Recommendation Now
                </Button>
                <Button onClick={onStartQuiz}>
                    Take the Personality Test
                    <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </CardFooter>
        </Card>
    );
}
