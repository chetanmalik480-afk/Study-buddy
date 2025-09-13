import Image from 'next/image';
import type { AnalyzeQuizAnswersOutput } from '@/ai/flows/analyze-quiz-answers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw, Milestone } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

type ResultsScreenProps = {
  result: AnalyzeQuizAnswersOutput;
  onRetake: () => void;
};

export default function ResultsScreen({ result, onRetake }: ResultsScreenProps) {
  const { title, description, imageUrl, guidance, roadmap } = result.careerRecommendation;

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
      <CardContent className="space-y-6">
        <p className="text-lg">{description}</p>
        
        <div>
          <h3 className="text-2xl font-headline text-accent mb-2">Your Career Roadmap</h3>
          <p className="text-muted-foreground mb-4">{guidance}</p>
          <Accordion type="single" collapsible className="w-full" defaultValue="item-1">
            {roadmap.sort((a,b) => a.step - b.step).map((item, index) => (
              <AccordionItem key={index} value={`item-${item.step}`}>
                <AccordionTrigger>
                  <div className="flex items-center gap-4">
                    <Milestone className="h-6 w-6 text-primary" />
                    <div className="text-left">
                      <p className="text-sm text-muted-foreground">Step {item.step}</p>
                      <p className="font-semibold text-lg">{item.title}</p>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pl-14">
                  {item.description}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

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
