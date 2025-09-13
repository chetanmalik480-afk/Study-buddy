
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, TrendingUp, Star } from 'lucide-react';
import { careerData } from '@/lib/career-data';
import { Badge } from './ui/badge';
import { useProfileStore } from '@/stores/profile-store';
import { cn } from '@/lib/utils';

type CareerDiscoveryProps = {
    onStartQuiz: () => void;
    onSkipQuiz: () => void;
};

const FitBadge = ({ fit }: { fit: 'low' | 'medium' | 'high' }) => {
    const fitConfig = {
        low: { label: 'Good Fit', className: 'bg-blue-100 text-blue-800' },
        medium: { label: 'Great Fit', className: 'bg-green-100 text-green-800' },
        high: { label: 'Excellent Fit', className: 'bg-primary/20 text-primary' },
    };
    const config = fitConfig[fit];
    return (
        <Badge variant="outline" className={cn("flex items-center gap-1", config.className)}>
            <Star className="h-3 w-3" /> {config.label}
        </Badge>
    );
}

const DemandBadge = ({ demand }: { demand: 'Low' | 'Medium' | 'High' }) => {
     const demandConfig = {
        Low: { label: 'Low Demand', className: 'bg-red-100 text-red-800' },
        Medium: { label: 'Medium Demand', className: 'bg-yellow-100 text-yellow-800' },
        High: { label: 'High Demand', className: 'bg-green-100 text-green-800' },
    };
    const config = demandConfig[demand];
    return (
        <Badge variant="outline" className={cn("flex items-center gap-1", config.className)}>
            <TrendingUp className="h-3 w-3" /> {config.label}
        </Badge>
    )
}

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
                    Based on your interest in {interestInfo?.title || 'your chosen field'}, here are some things to get excited about. You can explore these paths now, or take a short personality test for a custom recommendation.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                {interestInfo && (
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Potential Career Paths</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {interestInfo.exampleCareers.map(career => (
                                     <Link key={career.title} href={`/career/${encodeURIComponent(career.title.toLowerCase().replace(/ /g, '-'))}?title=${encodeURIComponent(career.title)}`} prefetch={false} className="no-underline group">
                                        <div className="rounded-lg border bg-card text-card-foreground h-full hover:bg-secondary transition-colors cursor-pointer flex flex-col">
                                            <div className="relative aspect-video w-full overflow-hidden rounded-t-lg">
                                                <Image 
                                                    src={career.imageUrl} 
                                                    alt={`Image for ${career.title}`} 
                                                    fill
                                                    className="object-cover transition-transform group-hover:scale-105"
                                                    data-ai-hint={career.imageHint}
                                                />
                                            </div>
                                            <div className="p-4 flex flex-col flex-1">
                                                <div className="font-semibold text-base mb-2 text-foreground flex-1">{career.title}</div>
                                                <div className="flex gap-2 mt-auto">
                                                    <FitBadge fit={career.fit} />
                                                    <DemandBadge demand={career.demand} />
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">Benefits of this Field</h3>
                            <ul className="space-y-2">
                                {interestInfo.benefits.slice(0, 3).map((benefit, index) => (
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
                        Alternatively, get a suggestion based on your profile now without taking the test.
                    </p>
                </div>
            </CardContent>
            <CardFooter className="flex-col sm:flex-row justify-end gap-2">
                 <Button onClick={onSkipQuiz} variant="secondary">
                    Get Recommendation Now
                </Button>
            </CardFooter>
        </Card>
    );
}
