'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

// Structure: { [careerTitle]: { [itemId]: boolean } }
type ProgressState = {
  completedSteps: Record<string, Record<string, boolean>>;
  toggleStep: (careerTitle: string, itemId: string) => void;
  clearProgress: () => void;
};

export const useProgressStore = create<ProgressState>()(
  persist(
    (set) => ({
      completedSteps: {},
      toggleStep: (careerTitle, itemId) =>
        set((state) => {
          const careerProgress = state.completedSteps[careerTitle] || {};
          const newCareerProgress = {
            ...careerProgress,
            [itemId]: !careerProgress[itemId],
          };
          return {
            completedSteps: {
              ...state.completedSteps,
              [careerTitle]: newCareerProgress,
            },
          };
        }),
      clearProgress: () => set({ completedSteps: {} }),
    }),
    {
      name: 'career-progress-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
