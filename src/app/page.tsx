'use client';

import { useState } from 'react';
import { analyzeQuizAnswers, type AnalyzeQuizAnswersInput, type AnalyzeQuizAnswersOutput } from '@/ai/flows/analyze-quiz-answers';
import { saveQuizResult } from '@/app/actions';
import WelcomeScreen from '@/components/welcome-screen';
import Quiz from '@/components/quiz';
import LoadingScreen from '@/components/loading-screen';
import ResultsScreen from '@/components/results-screen';
import { useToast } from '@/hooks/use-toast';
import { Compass } from 'lucide-react';
import { Card, CardHeader } from '@/components/ui/card';

type AppState = 'welcome' | 'quiz' | 'loading' | 'results';

export default function Home() {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [result, setResult] = useState<AnalyzeQuizAnswersOutput | null>(null);
  const { toast } = useToast();

  const handleStartQuiz = () => {
    setAppState('quiz');
  };

  const handleFinishQuiz = async (answers: AnalyzeQuizAnswersInput['answers']) => {
    setAppState('loading');
    try {
      const recommendation = await analyzeQuizAnswers({ answers });
      setResult(recommendation);

      saveQuizResult({ answers, recommendation }).catch(err => {
        console.error('Failed to save quiz results:', err);
      });

      setAppState('results');
    } catch (error) {
      console.error('Error analyzing quiz answers:', error);
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: "We couldn't analyze your answers. Please try again.",
      });
      setAppState('welcome');
    }
  };

  const handleRetakeQuiz = () => {
    setResult(null);
    setAppState('welcome');
  };

  const renderContent = () => {
    switch (appState) {
      case 'quiz':
        return <Quiz onFinish={handleFinishQuiz} />;
      case 'loading':
        return <LoadingScreen />;
      case 'results':
        return result && <ResultsScreen result={result} onRetake={handleRetakeQuiz} />;
      case 'welcome':
      default:
        return <WelcomeScreen onStart={handleStartQuiz} />;
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
      <header className="absolute top-0 left-0 p-6">
        <div className="flex items-center gap-2 text-foreground">
          <Compass className="h-6 w-6" />
          <h1 className="font-headline text-2xl font-semibold">CareerCompass</h1>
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
