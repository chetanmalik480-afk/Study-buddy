'use client';

import { useState } from 'react';
import { quizQuestions, type QuizQuestion, type QuizOption } from '@/lib/quiz-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { ArrowRight } from 'lucide-react';

type QuizProps = {
  onFinish: (answers: Record<string, string>) => void;
};

export default function Quiz({ onFinish }: QuizProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selectedOption, setSelectedOption] = useState<string | null>(null);

  const currentQuestion = quizQuestions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === quizQuestions.length - 1;
  const progressValue = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;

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
    <Card className="w-full shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
      <CardHeader>
        <Progress value={progressValue} className="mb-4 h-2" />
        <CardDescription className="text-sm font-semibold text-accent">
          Personality Test: Question {currentQuestionIndex + 1} of {quizQuestions.length}
        </CardDescription>
        <CardTitle className="text-2xl">{currentQuestion.questionText}</CardTitle>
      </CardHeader>
      <CardContent>
        <RadioGroup
          value={selectedOption ?? ''}
          onValueChange={setSelectedOption}
          className="grid gap-4"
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
      </CardContent>
      <CardFooter>
        <Button onClick={handleNext} disabled={selectedOption === null} className="ml-auto">
          {isLastQuestion ? 'See My Career' : 'Next'}
          <ArrowRight />
        </Button>
      </CardFooter>
    </Card>
  );
}
