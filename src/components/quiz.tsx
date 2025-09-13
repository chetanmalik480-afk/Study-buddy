
'use client';

import { useState } from 'react';
import { quizQuestions, type QuizQuestion, type QuizOption } from '@/lib/quiz-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useLanguageStore } from '@/stores/language-store';

type QuizProps = {
  interest: string;
  onFinish: (answers: Record<string, string>) => void;
  onBack: () => void;
};

export default function Quiz({ interest, onFinish, onBack }: QuizProps) {
  const { text } = useLanguageStore();
  const questions = quizQuestions[interest] || quizQuestions.general;
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;
  const progressValue = ((currentQuestionIndex + 1) / questions.length) * 100;

  const handleNext = () => {
    if (selectedOption === null) return;

    const newAnswers = { ...answers, [currentQuestion.id]: selectedOption };
    setAnswers(newAnswers);
    setSelectedOption(null);

    if (isLastQuestion) {
      onFinish(newAnswers);
    } else {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  return (
    <div className="w-full animate-in fade-in-0 zoom-in-95 duration-500">
      <div className="mb-4">
        <Progress value={progressValue} className="h-2" />
        <CardDescription className="text-xs font-semibold text-accent mt-2 text-right">
          {text.question} {currentQuestionIndex + 1} of {questions.length}
        </CardDescription>
      </div>
      <h3 className="text-xl font-semibold mb-4">{currentQuestion.questionText}</h3>
      <RadioGroup
        value={selectedOption ?? ''}
        onValueChange={setSelectedOption}
        className="grid gap-3"
      >
        {currentQuestion.options.map((option: QuizOption) => (
          <Label
            key={option.value}
            htmlFor={option.value}
            className="flex items-center space-x-3 rounded-md border p-4 transition-colors hover:bg-secondary has-[[data-state=checked]]:bg-secondary has-[[data-state=checked]]:border-primary has-[[data-state=checked]]:ring-2 has-[[data-state=checked]]:ring-primary"
          >
            <RadioGroupItem value={option.value} id={option.value} />
            <span className="font-normal text-foreground">{option.label}</span>
          </Label>
        ))}
      </RadioGroup>
      <div className="mt-6 flex justify-between">
        <Button onClick={onBack} variant="outline">
          <ArrowLeft />
          {text.back}
        </Button>
        <Button onClick={handleNext} disabled={selectedOption === null}>
          {isLastQuestion ? text.seeMyCareer : text.next}
          <ArrowRight />
        </Button>
      </div>
    </div>
  );
}
