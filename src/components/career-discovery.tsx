import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { careerData } from '@/lib/career-data';
import { Badge } from './ui/badge';
import { useProfileStore } from '@/stores/profile-store';

type CareerDiscoveryProps = {
    onStartQuiz: () => void;
    onSkipQuiz: () => void;
};

export default function CareerDiscovery({ onStartQuiz, onSkipQuiz }: CareerDiscoveryProps) {
    const { userData } = useProfileStore();
    const interestInfo = careerData.find(c => c.id === userData?.interest);

    return (
        <Card className="w-full shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
            <CardHeader>
                <CardTitle className="text-3xl font-headline text-accent">
                    Hey, {userData?.name || 'Explorer'}! Ready to explore the world of {interestInfo?.title || 'your interest'}?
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
                                     <Button key={career.title} asChild variant="secondary" className="cursor-pointer hover:bg-primary/20 h-auto">
                                        <Link href={`/career/${encodeURIComponent(career.title.toLowerCase().replace(/ /g, '-'))}?title=${encodeURIComponent(career.title)}`} prefetch={false}>
                                            <Badge variant="secondary" className="text-sm whitespace-normal text-left">
                                                {career.title}
                                            </Badge>
                                        </Link>
                                    </Button>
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
