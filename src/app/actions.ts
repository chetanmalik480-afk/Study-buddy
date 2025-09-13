'use server';

import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import type { AnalyzeQuizAnswersInput, AnalyzeQuizAnswersOutput } from '@/ai/flows/analyze-quiz-answers';

export async function saveQuizResult(data: {
  answers: AnalyzeQuizAnswersInput['answers'];
  recommendation: AnalyzeQuizAnswersOutput;
}) {
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    console.log('Firebase not configured, skipping save. Please set up your .env.local file.');
    return { success: true, message: 'Firebase not configured, skipped save.' };
  }
  
  try {
    const docRef = await addDoc(collection(db, 'quizResults'), {
      ...data,
      createdAt: serverTimestamp(),
    });
    console.log('Document written with ID: ', docRef.id);
    return { success: true, id: docRef.id };
  } catch (e) {
    console.error('Error adding document: ', e);
    return { success: false, error: 'Failed to save result.' };
  }
}
