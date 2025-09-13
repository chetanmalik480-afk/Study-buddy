'use client';

import { useState, useEffect } from 'react';
import { analyzeQuizAnswers, type AnalyzeQuizAnswersInput, type AnalyzeQuizAnswersOutput } from '@/ai/flows/analyze-quiz-answers';
import { saveQuizResult, getUserProfile, saveUserProfile } from '@/app/actions';
import WelcomeScreen from '@/components/welcome-screen';
import ProfileSetup from '@/components/profile-setup';
import Quiz from '@/components/quiz';
import LoadingScreen from '@/components/loading-screen';
import ResultsScreen from '@/components/results-screen';
import { useToast } from '@/hooks/use-toast';
import { Compass, LogOut } from 'lucide-react';
import { useAuth, AuthProvider } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';

type AppState = 'welcome' | 'profileSetup' | 'quiz' | 'loading' | 'results';

function AppContent() {
  const { user, loading, signOut: doSignOut } = useAuth();
  const [appState, setAppState] = useState<AppState>('welcome');
  const [result, setResult] = useState<AnalyzeQuizAnswersOutput | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (loading) {
      setAppState('loading');
      return;
    }

    const checkProfile = async () => {
      if (user) {
        const profile = await getUserProfile(user.uid);
        if (profile) {
          setAppState('quiz');
        } else {
          setAppState('profileSetup');
        }
      } else {
        setAppState('welcome');
        setResult(null);
      }
    };

    checkProfile();
  }, [user, loading]);


  const handleFinishProfileSetup = async (profileData: any) => {
    if(!user) return;
    try {
        await saveUserProfile(user.uid, profileData);
        toast({
            title: "Profile Saved!",
            description: "Your profile has been successfully saved.",
        });
        setAppState('quiz');
    } catch(error) {
        console.error('Error saving profile:', error);
        toast({
            variant: 'destructive',
            title: 'Uh oh! Something went wrong.',
            description: "We couldn't save your profile. Please try again.",
        });
    }
  }


  const handleFinishQuiz = async (answers: AnalyzeQuizAnswersInput['answers']) => {
    setAppState('loading');
    try {
      const recommendation = await analyzeQuizAnswers({ answers });
      setResult(recommendation);

      if (user) {
        saveQuizResult({ answers, recommendation }).catch(err => {
          console.error('Failed to save quiz results:', err);
        });
      }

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
  
  const handleSignOut = async () => {
    await doSignOut();
    setAppState('welcome');
  };

  const handleRetakeQuiz = () => {
    setResult(null);
    setAppState('quiz');
  };

  if (loading && appState === 'loading') {
    return <LoadingScreen />;
  }

  const renderContent = () => {
    switch (appState) {
      case 'profileSetup':
        return <ProfileSetup onFinish={handleFinishProfileSetup} />;
      case 'quiz':
        return <Quiz onFinish={handleFinishQuiz} />;
      case 'loading':
        return <LoadingScreen />;
      case 'results':
        return result && <ResultsScreen result={result} onRetake={handleRetakeQuiz} />;
      case 'welcome':
      default:
        return <WelcomeScreen />;
    }
  };

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center bg-background p-4">
       <header className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between">
        <div className="flex items-center gap-2 text-foreground">
          <Compass className="h-6 w-6" />
          <h1 className="font-headline text-2xl font-semibold">Study Buddy</h1>
        </div>
        {user && (
          <Button variant="ghost" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        )}
      </header>
      <main className="flex w-full flex-1 items-center justify-center">
        <div className="w-full max-w-2xl transition-all duration-300 ease-in-out">
          {renderContent()}
        </div>
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
