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
import { marketDataTool } from '@/ai/tools/market-data';

const AnalyzeQuizAnswersInputSchema = z.object({
  answers: z
    .record(z.string(), z.string())
    .describe('A map of question IDs to the user selected answers.'),
});
export type AnalyzeQuizAnswersInput = z.infer<typeof AnalyzeQuizAnswersInputSchema>;

const MarketDataOutputSchema = z.object({
  salary: z.object({
    low: z.number().describe('The lower end of the salary range.'),
    high: z.number().describe('The higher end of the salary range.'),
    average: z.number().describe('The average salary.'),
  }),
  demand: z.string().describe('The current job market demand for this career (e.g., High, Medium, Low).'),
  trending: z.boolean().describe('Whether the career is currently trending.'),
});

const AnalyzeQuizAnswersOutputSchema = z.object({
  careerRecommendation: z.object({
    title: z.string().describe('The title of the recommended career.'),
    description: z.string().describe('A short description of the recommended career.'),
    imageUrl: z.string().describe('An image URL representing the recommended career.'),
    guidance: z.string().describe('General guidance and advice for pursuing this career path.'),
    roadmap: z.array(z.object({
      step: z.number().describe('The step number in the roadmap.'),
      title: z.string().describe('The title of the roadmap step.'),
      description: z.string().describe('A detailed description of the roadmap step.'),
    })).describe('A step-by-step roadmap to achieve the recommended career.'),
    mentors: z.array(z.object({
      name: z.string().describe("The mentor's name."),
      title: z.string().describe("The mentor's current title or role."),
      bio: z.string().describe("A short biography of the mentor, highlighting their experience related to the recommended career."),
      imageUrl: z.string().describe("A URL for the mentor's profile picture."),
    })).describe('A list of 3 potential mentors for the recommended career. These should be fictional but realistic.'),
  }),
  marketData: MarketDataOutputSchema.optional().describe('The market data for the recommended career.'),
});
export type AnalyzeQuizAnswersOutput = z.infer<typeof AnalyzeQuizAnswersOutputSchema>;

export async function analyzeQuizAnswers(input: AnalyzeQuizAnswersInput): Promise<AnalyzeQuizAnswersOutput> {
  return analyzeQuizAnswersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeQuizAnswersPrompt',
  input: {schema: AnalyzeQuizAnswersInputSchema},
  output: {schema: AnalyzeQuizAnswersOutputSchema},
  tools: [marketDataTool],
  prompt: `You are a career counselor AI. You will analyze the user's quiz answers and recommend a career.

  Answers: {{{answers}}}

  Based on these answers, recommend a career, provide a title, a short description, and an image URL for the career.
  Also provide general guidance for pursuing this career, a step-by-step roadmap with at least 3 steps, and a list of 3 fictional but realistic mentors.
  The images should be representative of the career and be visually appealing. Mentor images should be professional headshots.

  After deciding on a career recommendation, you MUST use the getMarketData tool to fetch the latest market data for the recommended career title.
  
  Your final response must be a single, valid JSON object that conforms to the output schema.
  `,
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
