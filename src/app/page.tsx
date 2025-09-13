

'use client';

import { useState, useEffect } from 'react';
import { analyzeQuizAnswers, type AnalyzeQuizAnswersInput, type AnalyzeQuizAnswersOutput } from '@/ai/flows/analyze-quiz-answers';
import WelcomeScreen from '@/components/welcome-screen';
import ProfileSetup from '@/components/profile-setup';
import CareerDiscovery from '@/components/career-discovery';
import Quiz from '@/components/quiz';
import LoadingScreen from '@/components/loading-screen';
import ResultsScreen from '@/components/results-screen';
import { useToast } from '@/hooks/use-toast';
import { Compass, Gamepad2, Bot, Languages } from 'lucide-react';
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import ChatDialog from '@/components/chat-dialog';
import { ThemeToggle } from '@/components/theme-toggle';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';


type AppState = 'welcome' | 'profile' | 'career-discovery' | 'loading' | 'results';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [result, setResult] = useState<AnalyzeQuizAnswersOutput | null>(null);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { userData, setUserData } = useProfileStore();
  const { toast } = useToast();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Effect to handle browser back/forward navigation and initial state
  useEffect(() => {
    const page = searchParams.get('page');
    const validStates: AppState[] = ['welcome', 'profile', 'career-discovery', 'results'];
    
    if (page && validStates.includes(page as AppState)) {
      // If user has no data and tries to access other pages, redirect to welcome
      if (!userData && (page === 'career-discovery' || page === 'results')) {
        updateStateAndUrl('welcome');
      } else {
        setAppState(page as AppState);
      }
    } else {
      // Default to welcome state
      updateStateAndUrl('welcome');
    }
  }, [searchParams, pathname, router, userData]);
  
  const updateStateAndUrl = (newState: AppState) => {
    setAppState(newState);
    router.push(`${pathname}?page=${newState}`, { scroll: false });
  };

  const handleStart = () => {
    updateStateAndUrl('profile');
  };

  const handleProfileFinish = (data: AnalyzeQuizAnswersInput['userProfile']) => {
    const cleanedData = {
      ...data,
      githubUrl: data.githubUrl || undefined,
      linkedinUrl: data.linkedinUrl || undefined,
    };
    setUserData(cleanedData);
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
        userProfile: {
          ...userData,
          githubUrl: userData.githubUrl || undefined,
          linkedinUrl: userData.linkedinUrl || undefined,
        },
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

  const handleEditProfile = () => {
    updateStateAndUrl('profile');
  };
  
  const handleBackToProfile = () => {
    updateStateAndUrl('profile');
  };
  
  const handleSetLanguage = (lang: string) => {
    toast({
        title: `Language Changed to ${lang}`,
        description: "The app content would now be in your selected language."
    })
  }

  const renderContent = () => {
    switch (appState) {
      case 'profile':
        return <ProfileSetup onFinish={handleProfileFinish} />;
      case 'career-discovery':
        return userData && <CareerDiscovery onStartQuiz={handleStartQuiz} onSkipQuiz={handleSkipQuiz} onBack={handleBackToProfile} />;
      case 'loading':
        return <LoadingScreen />;
      case 'results':
        return result && <ResultsScreen result={result} onRetake={handleRetakeQuiz} />;
      case 'welcome':
      default:
        return <WelcomeScreen onStart={handleStart} />;
    }
  };

  return (
    <TooltipProvider>
      <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
        <header className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between">
          <div className="flex items-center gap-2 text-foreground">
             {userData && (appState === 'career-discovery' || appState === 'results') ? (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={handleEditProfile} className="rounded-full">
                    <Avatar className="h-8 w-8">
                      
                      <AvatarFallback>{userData.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Edit Profile</p>
                </TooltipContent>
              </Tooltip>
            ) : <Compass className="h-6 w-6" />}
            <h1 className="font-headline text-2xl font-semibold">Study Buddy</h1>
          </div>
          <div className="flex items-center gap-2">
            <DropdownMenu>
              <Tooltip>
                <TooltipTrigger asChild>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Languages className="h-5 w-5" />
                      <span className="sr-only">Change language</span>
                    </Button>
                  </DropdownMenuTrigger>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Change language</p>
                </TooltipContent>
              </Tooltip>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => handleSetLanguage('English')}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSetLanguage('Español')}>
                  Español
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSetLanguage('Français')}>
                  Français
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSetLanguage('Deutsch')}>
                  Deutsch
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSetLanguage('Português')}>
                  Português
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSetLanguage('Italiano')}>
                  Italiano
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSetLanguage('日本語')}>
                  日本語
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSetLanguage('中文')}>
                  中文
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSetLanguage('हिन्दी')}>
                  हिन्दी
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => handleSetLanguage('العربية')}>
                  العربية
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <ThemeToggle />
            {appState === 'career-discovery' && (
                <>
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
                </>
            )}
          </div>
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
              <Quiz 
                interest={userData?.interest || 'general'}
                onFinish={handleFinishQuiz} 
                onBack={() => setIsQuizOpen(false)} 
              />
            </div>
          </DialogContent>
        </Dialog>
         {userData && <ChatDialog open={isChatOpen} onOpenChange={setIsChatOpen} userProfile={userData} />}
      </div>
    </TooltipProvider>
  );
}
