
'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getCareerDetails, type GetCareerDetailsInput, type GetCareerDetailsOutput } from '@/ai/flows/get-career-details';
import LoadingScreen from '@/components/loading-screen';
import ResultsScreen from '@/components/results-screen';
import { Button } from '@/components/ui/button';
import { useProfileStore } from '@/stores/profile-store';
import { useToast } from '@/hooks/use-toast';
import { ArrowLeft } from 'lucide-react';


export default function CareerDetailsPage() {
    const [result, setResult] = useState<GetCareerDetailsOutput | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    const router = useRouter();
    const searchParams = useSearchParams();
    const { userData } = useProfileStore();
    const { toast } = useToast();

    useEffect(() => {
        const careerTitle = searchParams.get('title');

        if (!careerTitle) {
            setError('Career title not provided.');
            setIsLoading(false);
            return;
        }

        if (!userData) {
            toast({
                variant: 'destructive',
                title: 'No Profile Data',
                description: "We couldn't find your profile. Redirecting you to the start.",
            });
            router.push('/?page=profile');
            return;
        }

        const fetchDetails = async () => {
            setIsLoading(true);
            setError(null);
            try {
                const userProfile: GetCareerDetailsInput['userProfile'] = {
                    ...userData,
                    githubUrl: userData.githubUrl || undefined,
                    linkedinUrl: userData.linkedinUrl || undefined,
                };
                const details = await getCareerDetails({ careerTitle, userProfile });
                setResult(details);
            } catch (err) {
                console.error("Error fetching career details:", err);
                setError("Sorry, we couldn't fetch the details for this career. Please try again later.");
                toast({
                    variant: 'destructive',
                    title: 'Something went wrong',
                    description: "We couldn't load the career details. Please go back and try again.",
                });
            } finally {
                setIsLoading(false);
            }
        };

        fetchDetails();
    }, [searchParams, userData, router, toast]);

    const handleGoBack = () => {
        router.push('/?page=career-discovery');
    };

    if (isLoading) {
        return <LoadingScreen />;
    }

    if (error || !result) {
        return (
            <div className="flex flex-col items-center justify-center p-8 text-center h-screen">
                <div className="bg-card p-8 rounded-lg shadow-lg">
                    <h2 className="font-headline text-3xl text-destructive mb-4">Oops!</h2>
                    <p className="text-lg text-muted-foreground mb-6">{error || 'Could not load career details.'}</p>
                    <Button onClick={handleGoBack}>
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Go Back
                    </Button>
                </div>
            </div>
        )
    }

    return (
        <div className="w-full py-8">
             <Button onClick={handleGoBack} variant="outline" className="mb-4 ml-4 md:ml-0">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Career Discovery
            </Button>
            <ResultsScreen result={result} onRetake={handleGoBack} />
        </div>
    );
}
