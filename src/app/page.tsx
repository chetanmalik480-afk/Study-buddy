'use client';

import { useState } from 'react';
import { analyzeQuizAnswers, type AnalyzeQuizAnswersInput, type AnalyzeQuizAnswersOutput } from '@/ai/flows/analyze-quiz-answers';
import ProfileSetup from '@/components/profile-setup';
import CareerDiscovery from '@/components/career-discovery';
import Quiz from '@/components/quiz';
import LoadingScreen from '@/components/loading-screen';
import ResultsScreen from '@/components/results-screen';
import { useToast } from '@/hooks/use-toast';
import { Compass } from 'lucide-react';

type AppState = 'profile' | 'career-discovery' | 'quiz' | 'loading' | 'results';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('profile');
  const [result, setResult] = useState<AnalyzeQuizAnswersOutput | null>(null);
  const [userData, setUserData] = useState<AnalyzeQuizAnswersInput['userProfile'] | null>(null);
  const { toast } = useToast();

  const handleProfileFinish = (data: AnalyzeQuizAnswersInput['userProfile']) => {
    setUserData(data);
    setAppState('career-discovery');
  };

  const handleStartQuiz = () => {
    setAppState('quiz');
  };

  const handleFinishQuiz = async (answers: AnalyzeQuizAnswersInput['answers']) => {
    setAppState('loading');
    if (!userData) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: "We couldn't find your profile data. Please start over.",
      });
      setAppState('profile');
      return;
    }
    
    try {
      const recommendation = await analyzeQuizAnswers({ 
        answers,
        userProfile: userData,
      });
      setResult(recommendation);
      setAppState('results');
    } catch (error) {
      console.error('Error analyzing quiz answers:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: "We couldn't analyze your answers. Please try again.",
      });
      setAppState('quiz');
    }
  };

  const handleRetakeQuiz = () => {
    setResult(null);
    setAppState('quiz');
  };
  
  const handleSkipQuiz = () => {
    // Call the AI with an empty set of answers
    handleFinishQuiz({});
  };

  const renderContent = () => {
    switch (appState) {
      case 'career-discovery':
        return <CareerDiscovery onStartQuiz={handleStartQuiz} onSkipQuiz={handleSkipQuiz} userName={userData?.name} userInterest={userData?.interest} />;
      case 'quiz':
        return <Quiz onFinish={handleFinishQuiz} />;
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
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
       <header className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-foreground">
          <Compass className="h-6 w-6" />
          <h1 className="font-headline text-2xl font-semibold">Study Buddy</h1>
        </div>
      </header>
      <main className="flex w-full flex-1 items-center justify-center">
        <div className="w-full max-w-2xl transition-all duration-300 ease-in-out">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}
