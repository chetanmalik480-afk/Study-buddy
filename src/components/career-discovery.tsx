

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, TrendingUp, Star, ArrowLeft } from 'lucide-react';
import { careerData } from '@/lib/career-data';
import { Badge } from './ui/badge';
import { useProfileStore } from '@/stores/profile-store';
import { cn } from '@/lib/utils';
import { useLanguageStore } from '@/stores/language-store';

type CareerDiscoveryProps = {
    onStartQuiz: () => void;
    onSkipQuiz: () => void;
    onBack: () => void;
};

const FitBadge = ({ fit }: { fit: 'low' | 'medium' | 'high' }) => {
    const {text} = useLanguageStore();
    const fitConfig = {
        low: { label: text.goodFit, className: 'bg-blue-100 text-blue-800' },
        medium: { label: text.greatFit, className: 'bg-green-100 text-green-800' },
        high: { label: text.excellentFit, className: 'bg-primary/20 text-primary' },
    };
    const config = fitConfig[fit];
    return (
        <Badge variant="outline" className={cn("flex items-center gap-1", config.className)}>
            <Star className="h-3 w-3" /> {config.label}
        </Badge>
    );
}

const DemandBadge = ({ demand }: { demand: 'Low' | 'Medium' | 'High' }) => {
    const {text} = useLanguageStore();
     const demandConfig = {
        Low: { label: text.lowDemand, className: 'bg-red-100 text-red-800' },
        Medium: { label: text.mediumDemand, className: 'bg-yellow-100 text-yellow-800' },
        High: { label: text.highDemand, className: 'bg-green-100 text-green-800' },
    };
    const config = demandConfig[demand];
    return (
        <Badge variant="outline" className={cn("flex items-center gap-1", config.className)}>
            <TrendingUp className="h-3 w-3" /> {config.label}
        </Badge>
    )
}

export default function CareerDiscovery({ onStartQuiz, onSkipQuiz, onBack }: CareerDiscoveryProps) {
    const { userData } = useProfileStore();
    const interestInfo = careerData.find(c => c.id === userData?.interest);
    const { text } = useLanguageStore();

    return (
        <Card className="w-full shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
            <CardHeader>
                <CardTitle className="text-3xl font-headline text-accent">
                    {text.careerDiscoveryTitle.replace('{name}', userData?.name || text.explorer).replace('{interest}', interestInfo?.title || text.yourInterest)}
                </CardTitle>
                <CardDescription>
                    {text.careerDiscoveryDescription.replace('{interest}', interestInfo?.title || text.yourChosenField)}
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                
                {interestInfo && (
                    <div className="space-y-4">
                        <div>
                            <h3 className="font-semibold text-lg mb-2">{text.potentialCareerPaths}</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {interestInfo.exampleCareers.map(career => (
                                     <Link key={career.title} href={`/career/${encodeURIComponent(career.title.toLowerCase().replace(/ /g, '-'))}?title=${encodeURIComponent(career.title)}`} prefetch={false} className="no-underline group">
                                        <div className="rounded-lg border bg-card text-card-foreground h-full hover:bg-secondary transition-colors cursor-pointer p-4 flex flex-col">
                                            <div className="font-semibold text-base mb-2 text-foreground flex-1">{career.title}</div>
                                            <div className="flex gap-2 mt-auto">
                                                <FitBadge fit={career.fit} />
                                                <DemandBadge demand={career.demand} />
                                            </div>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h3 className="font-semibold text-lg mb-2">{text.benefitsOfField}</h3>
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
                        {text.getRecommendationNowText}
                    </p>
                </div>
            </CardContent>
            <CardFooter className="flex-col sm:flex-row justify-between items-center gap-2">
                 <Button onClick={onBack} variant="ghost" size="icon">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="sr-only">{text.goBack}</span>
                 </Button>
                 <Button onClick={onSkipQuiz}>
                    {text.getRecommendationNow}
                </Button>
            </CardFooter>
        </Card>
    );
}
