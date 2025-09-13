import { useMemo } from 'react';
import Image from 'next/image';
import type { AnalyzeQuizAnswersOutput } from '@/ai/flows/analyze-quiz-answers';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { RefreshCw, TrendingUp, DollarSign, BarChart, Users, BookOpen, Target, Briefcase, Award, CheckCircle2, Info } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Checkbox } from './ui/checkbox';
import { Label } from './ui/label';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { useProgressStore } from '@/stores/progress-store';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import DailyTask from './daily-task';

type ResultsScreenProps = {
  result: AnalyzeQuizAnswersOutput;
  onRetake: () => void;
};

type RoadmapItem = {
    id: string;
    title: string;
    description: string;
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(value);
};

const RoadmapCategory = ({ title, icon, items, careerTitle }: { title: string; icon: React.ReactNode; items: RoadmapItem[]; careerTitle: string; }) => {
    const { completedSteps, toggleStep } = useProgressStore();
    const { toast } = useToast();

    if (!items || items.length === 0) return null;

    const handleStepToggle = (itemId: string, itemTitle: string) => {
        toggleStep(careerTitle, itemId);
        const isCompleted = !!completedSteps[careerTitle]?.[itemId];
        // Give toast notification only when completing, not un-completing
        if (!isCompleted) {
            toast({
                title: "Progress Unlocked!",
                description: `Great job on finishing: "${itemTitle}"`,
            });
        }
    };

    return (
        <div className="mt-4">
            <h4 className="flex items-center gap-2 font-semibold text-lg">
                {icon}
                {title}
            </h4>
            <div className="mt-2 space-y-2">
                {items.map((item) => (
                    <div
                        key={item.id}
                        className="flex items-start gap-4 rounded-lg border p-3 has-[[data-state=checked]]:bg-secondary"
                    >
                        <Checkbox
                            id={item.id}
                            checked={!!completedSteps[careerTitle]?.[item.id]}
                            onCheckedChange={() => handleStepToggle(item.id, item.title)}
                            className="mt-1"
                        />
                        <div className="grid gap-0.5">
                            <Label htmlFor={item.id} className="font-medium cursor-pointer">
                                {item.title}
                            </Label>
                            <p className="text-sm text-muted-foreground">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};


export default function ResultsScreen({ result, onRetake }: ResultsScreenProps) {
  const { careerRecommendation, marketData } = result;
  const { title, description, imageUrl, guidance, roadmap, mentors, skillGapAnalysis } = careerRecommendation;

  const { completedSteps } = useProgressStore();

  const { totalSteps, completedStepsCount } = useMemo(() => {
    let total = 0;
    let completed = 0;
    const careerProgress = completedSteps[title] || {};

    roadmap.forEach(phase => {
        const categories = [phase.skills, phase.courses, phase.projects, phase.internships, phase.certificates];
        categories.forEach(category => {
            if (category) {
                total += category.length;
                category.forEach(item => {
                    if (careerProgress[item.id]) {
                        completed++;
                    }
                });
            }
        });
    });

    return { totalSteps: total, completedStepsCount: completed };
  }, [roadmap, completedSteps, title]);
  
  const progressPercentage = totalSteps > 0 ? (completedStepsCount / totalSteps) * 100 : 0;


  return (
    <Card className="overflow-hidden border-2 shadow-lg animate-in fade-in-0 zoom-in-95 duration-500">
      <div className="aspect-video w-full overflow-hidden bg-secondary">
        <Image
          src={imageUrl}
          alt={`Image for ${title}`}
          width={1200}
          height={800}
          className="object-cover transition-transform duration-300 hover:scale-105"
        />
      </div>
      <CardHeader>
        <CardDescription className="font-semibold text-accent">Your Recommended Career Path</CardDescription>
        <CardTitle className="font-headline text-4xl md:text-5xl text-primary">{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-8">
        <p className="text-lg">{description}</p>
        
        <DailyTask careerTitle={title} />

        {marketData && (
          <div>
            <h3 className="text-2xl font-headline text-accent mb-2">Market Dashboard</h3>
            <p className="text-muted-foreground mb-4">{marketData.marketAnalysis}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
              <Card>
                <CardHeader className="items-center">
                  <DollarSign className="h-8 w-8 text-primary" />
                  <CardTitle>Avg. Salary</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-3xl font-bold">{formatCurrency(marketData.salary.average)}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatCurrency(marketData.salary.low)} - {formatCurrency(marketData.salary.high)}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="items-center">
                  <BarChart className="h-8 w-8 text-primary" />
                  <CardTitle>Job Demand</CardTitle>
                </CardHeader>
                <CardContent>
                   <Badge className={cn(
                      marketData.demand === 'High' && 'bg-green-500',
                      marketData.demand === 'Medium' && 'bg-yellow-500',
                      marketData.demand === 'Low' && 'bg-red-500',
                      'text-lg text-white'
                   )}>
                    {marketData.demand}
                  </Badge>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="items-center">
                  <TrendingUp className="h-8 w-8 text-primary" />
                  <CardTitle>Trend</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge className={cn(
                    marketData.trending ? 'bg-green-500 text-white' : 'bg-secondary',
                    'text-lg'
                  )}>
                    {marketData.trending ? 'Trending Up' : 'Stable'}
                  </Badge>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        <div>
          <h3 className="text-2xl font-headline text-accent mb-2">Your Career Roadmap</h3>
          <p className="text-muted-foreground mb-4">{guidance}</p>
          
          {skillGapAnalysis && (
            <Alert className="mb-4 bg-blue-50 border-blue-200">
                <Info className="h-4 w-4 text-blue-600" />
                <AlertTitle className="text-blue-800 font-semibold">Skill Gap Analysis</AlertTitle>
                <AlertDescription className="text-blue-700">
                    {skillGapAnalysis}
                </AlertDescription>
            </Alert>
          )}

          <div className="space-y-2 mb-4">
            <Label>Overall Progress: {completedStepsCount} of {totalSteps} items completed</Label>
            <Progress value={progressPercentage} />
          </div>

          <Accordion type="single" collapsible defaultValue="phase-0" className="w-full">
            {roadmap.sort((a,b) => a.phase.localeCompare(b.phase)).map((phase, index) => (
              <AccordionItem key={index} value={`phase-${index}`}>
                <AccordionTrigger className="text-xl font-semibold">
                  {phase.phase}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground mb-4">{phase.description}</p>
                  <RoadmapCategory title="Skills to Learn" icon={<CheckCircle2 className="text-blue-500" />} items={phase.skills} careerTitle={title} />
                  <RoadmapCategory title="Courses & Learning" icon={<BookOpen className="text-green-500" />} items={phase.courses} careerTitle={title} />
                  <RoadmapCategory title="Projects to Build" icon={<Target className="text-purple-500" />} items={phase.projects} careerTitle={title} />
                  <RoadmapCategory title="Internships & Experience" icon={<Briefcase className="text-orange-500" />} items={phase.internships} careerTitle={title} />
                  <RoadmapCategory title="Certificates" icon={<Award className="text-yellow-500" />} items={phase.certificates} careerTitle={title} />
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>

        {mentors && mentors.length > 0 && (
          <div>
            <h3 className="text-2xl font-headline text-accent mb-4 flex items-center gap-2">
              <Users />
              Find a Mentor
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {mentors.map((mentor, index) => (
                <Card key={index} className="flex flex-col items-center text-center p-4">
                    <Avatar className="w-24 h-24 mb-4 border-4 border-primary">
                        <div className="relative w-full h-full rounded-full overflow-hidden">
                          <Image src={mentor.imageUrl} alt={mentor.name} fill style={{objectFit: 'cover'}} />
                        </div>
                        <AvatarFallback>{mentor.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <CardTitle className="text-xl">{mentor.name}</CardTitle>
                    <CardDescription className="text-primary font-semibold">{mentor.title}</CardDescription>
                    <CardContent className="text-sm text-muted-foreground mt-2 p-0">
                        <p>{mentor.bio}</p>
                    </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

      </CardContent>
      <CardFooter>
        <Button onClick={onRetake} variant="outline">
          <RefreshCw className="mr-2 h-4 w-4" />
          Start Over
        </Button>
      </CardFooter>
    </Card>
  );
}
