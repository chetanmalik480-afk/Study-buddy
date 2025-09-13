'use server';

import type { AnalyzeQuizAnswersInput, AnalyzeQuizAnswersOutput } from '@/ai/flows/analyze-quiz-answers';

export async function saveQuizResult(data: {
  answers: AnalyzeQuizAnswersInput['answers'];
  recommendation: AnalyzeQuizAnswersOutput;
}) {
  // This is a placeholder for saving quiz results.
  // Since authentication is removed, we are not saving to Firestore.
  console.log('Quiz result would be saved here.');
  return { success: true, message: 'Quiz result processed.' };
}
