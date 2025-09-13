'use server';

import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp, doc, setDoc, getDoc } from 'firebase/firestore';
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

export async function saveUserProfile(userId: string, data: any) {
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    console.log('Firebase not configured, skipping save.');
    return { success: true, message: 'Firebase not configured, skipped save.' };
  }
  try {
    await setDoc(doc(db, 'userProfiles', userId), {
      ...data,
      updatedAt: serverTimestamp(),
    }, { merge: true });
    return { success: true };
  } catch (e) {
    console.error('Error saving user profile: ', e);
    return { success: false, error: 'Failed to save user profile.' };
  }
}

export async function getUserProfile(userId: string) {
  if (!process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID) {
    return null;
  }
  try {
    const docRef = doc(db, 'userProfiles', userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data();
    } else {
      return null;
    }
  } catch (e) {
    console.error('Error getting user profile: ', e);
    return null;
  }
}
