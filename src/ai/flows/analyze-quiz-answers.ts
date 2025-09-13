'use server';

/**
 * @fileOverview A quiz answer analyzer AI agent.
 *
 * - analyzeQuizAnswers - A function that handles the quiz analysis process.
 * - AnalyzeQuizAnswersInput - The input type for the analyzeQuizAnswers function.
 * - AnalyzeQuizAnswersOutput - The return type for the analyzeQuizAnswers function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeQuizAnswersInputSchema = z.object({
  answers: z
    .record(z.string(), z.string())
    .describe('A map of question IDs to the user selected answers.'),
});
export type AnalyzeQuizAnswersInput = z.infer<typeof AnalyzeQuizAnswersInputSchema>;

const AnalyzeQuizAnswersOutputSchema = z.object({
  careerRecommendation: z.object({
    title: z.string().describe('The title of the recommended career.'),
    description: z.string().describe('A short description of the recommended career.'),
    imageUrl: z.string().describe('An image URL representing the recommended career.'),
  }),
});
export type AnalyzeQuizAnswersOutput = z.infer<typeof AnalyzeQuizAnswersOutputSchema>;

export async function analyzeQuizAnswers(input: AnalyzeQuizAnswersInput): Promise<AnalyzeQuizAnswersOutput> {
  return analyzeQuizAnswersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeQuizAnswersPrompt',
  input: {schema: AnalyzeQuizAnswersInputSchema},
  output: {schema: AnalyzeQuizAnswersOutputSchema},
  prompt: `You are a career counselor AI. You will analyze the user's quiz answers and recommend a career.

  Answers: {{{answers}}}

  Based on these answers, recommend a career, provide a title, a short description, and an image URL for the career.  The image should be representative of the career and be visually appealing.
  Respond in a structured JSON format.  For example:

  {
    "careerRecommendation": {
      "title": "Software Engineer",
      "description": "Develops software applications.",
      "imageUrl": "https://example.com/software-engineer.jpg"
    }
  }`,
});

const analyzeQuizAnswersFlow = ai.defineFlow(
  {
    name: 'analyzeQuizAnswersFlow',
    inputSchema: AnalyzeQuizAnswersInputSchema,
    outputSchema: AnalyzeQuizAnswersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
