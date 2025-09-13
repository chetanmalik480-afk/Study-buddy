'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { defaultTextContent, type TextContent, availableLanguages } from '@/lib/text-content';

export type LanguageCode = keyof typeof availableLanguages;

type LanguageState = {
  language: LanguageCode;
  text: TextContent;
  isTranslating: boolean;
  setLanguage: (language: LanguageCode) => void;
  setTranslations: (translations: TextContent) => void;
  setIsTranslating: (isTranslating: boolean) => void;
};

export const useLanguageStore = create<LanguageState>()(
  (set) => ({
    language: 'en',
    text: defaultTextContent,
    isTranslating: false,
    setLanguage: (language) => set({ language }),
    setTranslations: (translations) => set({ text: translations }),
    setIsTranslating: (isTranslating) => set({ isTranslating }),
  }),
);
