'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { AnalyzeQuizAnswersInput } from '@/ai/flows/analyze-quiz-answers';

type ProfileState = {
  userData: AnalyzeQuizAnswersInput['userProfile'] | null;
  setUserData: (data: AnalyzeQuizAnswersInput['userProfile']) => void;
  clearUserData: () => void;
};

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      userData: null,
      setUserData: (data) => set({ userData: data }),
      clearUserData: () => set({ userData: null }),
    }),
    {
      name: 'user-profile-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => sessionStorage), // (optional) by default, 'localStorage' is used
    }
  )
);
