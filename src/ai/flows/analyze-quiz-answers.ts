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

const MarketDataOutputSchema = z.object({
  salary: z.object({
    low: z.number().describe('The lower end of the salary range.'),
    high: z.number().describe('The higher end of the salary range.'),
    average: z.number().describe('The average salary.'),
  }),
  demand: z.string().describe('The current job market demand for this career (e.g., High, Medium, Low).'),
  trending: z.boolean().describe('Whether the career is currently trending.'),
});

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
    guidance: z.string().describe('General guidance and advice for pursuing this career path.'),
    roadmap: z.array(z.object({
      step: z.number().describe('The step number in the roadmap.'),
      title: z.string().describe('The title of the roadmap step.'),
      description: z.string().describe('A detailed description of the roadmap step.'),
    })).describe('A step-by-step roadmap to achieve the recommended career.'),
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
  Also provide general guidance for pursuing this career, and a step-by-step roadmap with at least 3 steps.
  The image should be representative of the career and be visually appealing.

  After recommending a career, use the getMarketData tool to fetch real-time market data for the recommended career title.
  Include this data in your final response.

  Respond in a structured JSON format. For example:

  {
    "careerRecommendation": {
      "title": "Software Engineer",
      "description": "Develops software applications.",
      "imageUrl": "https://example.com/software-engineer.jpg",
      "guidance": "Becoming a software engineer requires a strong foundation in computer science and programming. Continuous learning is key as the field is always evolving.",
      "roadmap": [
        { "step": 1, "title": "Learn to Code", "description": "Start with fundamental programming languages like Python or JavaScript. Use online resources, tutorials, and build small projects to practice." },
        { "step": 2, "title": "Build a Portfolio", "description": "Create a portfolio of projects to showcase your skills to potential employers. Contribute to open-source projects to gain experience." },
        { "step": 3, "title": "Gain Experience", "description": "Apply for internships or entry-level positions. Network with other professionals in the field." }
      ]
    },
    "marketData": {
      "salary": { "low": 75000, "high": 150000, "average": 110000 },
      "demand": "High",
      "trending": true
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
