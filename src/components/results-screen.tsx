import Image from 'next/image';
import type { AnalyzeQuizAnswersOutput } from '@/ai/flows/analyze-quiz-answers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw } from 'lucide-react';

type ResultsScreenProps = {
  result: AnalyzeQuizAnswersOutput;
  onRetake: () => void;
};

export default function ResultsScreen({ result, onRetake }: ResultsScreenProps) {
  const { title, description, imageUrl } = result.careerRecommendation;

  return (
    <Card className="overflow-hidden border-2 shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
      <div className="aspect-video w-full overflow-hidden bg-secondary">
        <Image
          src={imageUrl}
          alt={`Image for ${title}`}
          width={1200}
          height={800}
          className="object-cover transition-transform duration-300 hover:scale-105"
          unoptimized // As AI can return any URL
        />
      </div>
      <CardHeader>
        <CardDescription className="font-semibold text-accent">Your Recommended Career Path</CardDescription>
        <CardTitle className="font-headline text-4xl md:text-5xl text-primary">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-lg">{description}</p>
      </CardContent>
      <CardFooter>
        <Button onClick={onRetake} variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Retake Quiz
        </Button>
      </CardFooter>
    </Card>
  );
}
