'use client';

import { useEffect } from 'react';
import { useHabitTrackerStore } from '@/stores/habit-tracker-store';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Check, Flame } from 'lucide-react';
import { getDailyTask } from '@/ai/flows/get-daily-task';
import { useToast } from '@/hooks/use-toast';
import { isToday } from 'date-fns';
import { Skeleton } from './ui/skeleton';

type DailyTaskProps = {
  careerTitle: string;
};

export default function DailyTask({ careerTitle }: DailyTaskProps) {
  const {
    task,
    streak,
    lastCompleted,
    setTask,
    completeTask,
    isLoading,
    setIsLoading,
  } = useHabitTrackerStore();
  const { toast } = useToast();

  useEffect(() => {
    const fetchTask = async () => {
      // Fetch a new task if there isn't one, or if the last one was completed on a previous day.
      if (!task || (lastCompleted && !isToday(new Date(lastCompleted)))) {
        setIsLoading(true);
        try {
          const newTask = await getDailyTask({ careerTitle });
          setTask(newTask);
        } catch (error) {
          console.error('Failed to fetch daily task:', error);
          // Set a fallback task if AI fails
          setTask({
            taskTitle: 'Review Your Goals',
            taskDescription: 'Take 5 minutes to look over your career roadmap and remind yourself of your goals.',
          });
        } finally {
          setIsLoading(false);
        }
      }
    };
    fetchTask();
  }, [careerTitle, task, lastCompleted, setTask, setIsLoading]);

  const handleComplete = () => {
    completeTask();
    toast({
      title: `🔥 Streak Increased to ${streak + 1}!`,
      description: "Great job! Consistency is key. See you tomorrow!",
    });
  };

  const isTaskCompletedToday = lastCompleted && isToday(new Date(lastCompleted));

  return (
    <div>
      <h3 className="text-2xl font-headline text-accent mb-2">Daily Learning Habit</h3>
      <Card className="bg-secondary/50">
        <CardHeader>
          <CardTitle className="flex justify-between items-start">
            <span>Today's Task</span>
            {streak > 0 && (
              <div className="flex items-center gap-1 text-sm font-semibold text-orange-500 bg-orange-100 rounded-full px-3 py-1">
                <Flame className="h-4 w-4" />
                {streak}-day streak!
              </div>
            )}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading && (
            <div className="space-y-2">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
            </div>
          )}
          {!isLoading && task && (
            <div>
              <p className="font-semibold text-lg">{task.taskTitle}</p>
              <CardDescription>{task.taskDescription}</CardDescription>
            </div>
          )}
          
          <Button
            onClick={handleComplete}
            disabled={isTaskCompletedToday || isLoading}
            className="w-full sm:w-auto"
          >
            <Check className="mr-2 h-4 w-4" />
            {isTaskCompletedToday ? "Completed! See you tomorrow." : "Mark as Complete"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
