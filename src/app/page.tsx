'use client';

import { useState, useEffect } from 'react';
import { analyzeQuizAnswers, type AnalyzeQuizAnswersInput, type AnalyzeQuizAnswersOutput } from '@/ai/flows/analyze-quiz-answers';
import ProfileSetup from '@/components/profile-setup';
import CareerDiscovery from '@/components/career-discovery';
import Quiz from '@/components/quiz';
import LoadingScreen from '@/components/loading-screen';
import ResultsScreen from '@/components/results-screen';
import { useToast } from '@/hooks/use-toast';
import { Compass, Gamepad2, Bot } from 'lucide-react';
import { useProfileStore } from '@/stores/profile-store';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import ChatDialog from '@/components/chat-dialog';

type AppState = 'profile' | 'career-discovery' | 'loading' | 'results';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('profile');
  const [result, setResult] = useState<AnalyzeQuizAnswersOutput | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { userData, setUserData } = useProfileStore();
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Effect to handle browser back/forward navigation
  useEffect(() => {
    const page = searchParams.get('page');
    const validStates: AppState[] = ['profile', 'career-discovery', 'results'];
    if (page && validStates.includes(page as AppState)) {
      setAppState(page as AppState);
    } else {
      // If no page param, default to profile and update URL
      router.replace(`${pathname}?page=profile`, { scroll: false });
      setAppState('profile');
    }
  }, [searchParams, pathname, router]);
  
  const updateStateAndUrl = (newState: AppState) => {
    setAppState(newState);
    router.push(`${pathname}?page=${newState}`, { scroll: false });
  };


  const handleProfileFinish = (data: AnalyzeQuizAnswersInput['userProfile']) => {
    setUserData(data);
    updateStateAndUrl('career-discovery');
  };

  const handleStartQuiz = () => {
    setIsQuizOpen(true);
  };
  
  const handleStartChat = () => {
    setIsChatOpen(true);
  };

  const handleFinishQuiz = async (answers: AnalyzeQuizAnswersInput['answers']) => {
    setIsQuizOpen(false);
    updateStateAndUrl('loading');
    if (!userData) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: "We couldn't find your profile data. Please start over.",
      });
      updateStateAndUrl('profile');
      return;
    }
    
    try {
      const recommendation = await analyzeQuizAnswers({ 
        answers,
        userProfile: userData,
      });
      setResult(recommendation);
      updateStateAndUrl('results');
    } catch (error) {
      console.error('Error analyzing quiz answers:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: "We couldn't analyze your answers. Please try again.",
      });
      // Go back to career discovery instead of quiz
      updateStateAndUrl('career-discovery');
    }
  };

  const handleRetakeQuiz = () => {
    setResult(null);
    updateStateAndUrl('career-discovery');
  };
  
  const handleSkipQuiz = () => {
    // Call the AI with an empty set of answers
    handleFinishQuiz({});
  };

  const renderContent = () => {
    switch (appState) {
      case 'career-discovery':
        return <CareerDiscovery onStartQuiz={handleStartQuiz} onSkipQuiz={handleSkipQuiz} />;
      case 'loading':
        return <LoadingScreen />;
      case 'results':
        return result && <ResultsScreen result={result} onRetake={handleRetakeQuiz} />;
      case 'profile':
      default:
        return <ProfileSetup onFinish={handleProfileFinish} />;
    }
  };

  return (
    <TooltipProvider>
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
        <header className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-foreground">
            <Compass className="h-6 w-6" />
            <h1 className="font-headline text-2xl font-semibold">Study Buddy</h1>
          </div>
          {appState === 'career-discovery' && (
              <div className="flex items-center gap-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button onClick={handleStartChat} variant="ghost" size="icon">
                      <Bot className="h-5 w-5" />
                      <span className="sr-only">Chat with AI Mentor</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Chat with AI Mentor</p>
                  </TooltipContent>
                </Tooltip>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button onClick={handleStartQuiz} variant="ghost" size="icon">
                      <Gamepad2 className="h-5 w-5" />
                       <span className="sr-only">Take Personality Test</span>
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>Take Personality Test</p>
                  </TooltipContent>
                </Tooltip>
              </div>
          )}
        </header>
        <main className="flex w-full flex-1 items-center justify-center">
          <div className="w-full max-w-2xl transition-all duration-300 ease-in-out">
            {renderContent()}
          </div>
        </main>
        <Dialog open={isQuizOpen} onOpenChange={setIsQuizOpen}>
          <DialogContent className="max-w-xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2 text-2xl font-headline text-accent">
                <Gamepad2 className="h-6 w-6" />
                Fun Personality Test!
              </DialogTitle>
              <DialogDescription>
                Just a few quick questions to find the best career fit for you.
              </DialogDescription>
            </DialogHeader>
            <div className="mt-4">
              <Quiz onFinish={handleFinishQuiz} />
            </div>
          </DialogContent>
        </Dialog>
         {userData && <ChatDialog open={isChatOpen} onOpenChange={setIsChatOpen} userProfile={userData} />}
      </div>
    </TooltipProvider>
  );
}
