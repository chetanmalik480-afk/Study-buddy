'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { isToday, startOfToday } from 'date-fns';
import type { GetDailyTaskOutput } from '@/ai/flows/get-daily-task';

type HabitTrackerState = {
  task: GetDailyTaskOutput | null;
  streak: number;
  lastCompleted: string | null; // ISO date string
  isLoading: boolean;
  setTask: (task: GetDailyTaskOutput) => void;
  completeTask: () => void;
  setIsLoading: (loading: boolean) => void;
  reset: () => void;
};

export const useHabitTrackerStore = create<HabitTrackerState>()(
  persist(
    (set, get) => ({
      task: null,
      streak: 0,
      lastCompleted: null,
      isLoading: false,
      setTask: (task) => set({ task }),
      setIsLoading: (loading) => set({ isLoading: loading }),
      completeTask: () => {
        const today = startOfToday().toISOString();
        
        // If the task is already completed today, do nothing.
        if (get().lastCompleted && isToday(new Date(get().lastCompleted!))) {
            return;
        }

        set((state) => {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);

          // Check if the last completed task was yesterday to continue the streak
          const newStreak = state.lastCompleted && isToday(new Date(state.lastCompleted))
            ? state.streak // Already completed today, shouldn't happen due to check above but good failsafe
            : state.lastCompleted && new Date(state.lastCompleted).toDateString() === yesterday.toDateString()
            ? state.streak + 1
            : 1; // Start a new streak

          return {
            lastCompleted: today,
            streak: newStreak,
          };
        });
      },
      reset: () => set({ task: null, streak: 0, lastCompleted: null }),
    }),
    {
      name: 'habit-tracker-storage',
      storage: createJSONStorage(() => localStorage), // Use localStorage for longer persistence
    }
  )
);
