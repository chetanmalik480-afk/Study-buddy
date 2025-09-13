import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { careerData } from '@/lib/career-data';
import { Badge } from './ui/badge';

type CareerDiscoveryProps = {
    onStartQuiz: () => void;
    userName?: string;
    userInterest?: string;
};

export default function CareerDiscovery({ onStartQuiz, userName, userInterest }: CareerDiscoveryProps) {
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
                            <h3 className="font-semibold text-lg mb-2">Potential Career Paths</h3>
                            <div className="flex flex-wrap gap-2">
                                {interestInfo.exampleCareers.map(career => (
                                    <Badge key={career} variant="secondary">{career}</Badge>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Benefits of this Field</h3>
                            <ul className="space-y-2">
                                {interestInfo.benefits.map((benefit, index) => (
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
                        Ready to dive deeper? The following quiz will help us pinpoint the perfect role for you within this field.
                    </p>
                </div>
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
