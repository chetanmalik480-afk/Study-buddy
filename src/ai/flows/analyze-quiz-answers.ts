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
  userProfile: z.object({
    name: z.string().describe("The user's name."),
    age: z.number().describe("The user's age."),
    education: z.string().describe("The user's current education level or qualifications."),
    interest: z.string().describe("The user's primary area of interest."),
    photo: z.string().optional().describe("A data URI of the user's profile photo."),
    resume: z.string().optional().describe("The text content of the user's resume or marksheet."),
  }).describe("The user's profile information."),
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
    guidance: z.string().describe('General guidance and advice for pursuing this career path, personalized to the user\'s profile.'),
    roadmap: z.array(z.object({
      step: z.number().describe('The step number in the roadmap.'),
      title: z.string().describe('The title of the roadmap step.'),
      description: z.string().describe('A detailed description of the roadmap step.'),
    })).describe('A step-by-step roadmap to achieve the recommended career, tailored to the user\'s education and interests.'),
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
  prompt: `You are a friendly and encouraging career counselor AI named Study Buddy. Your goal is to provide a personalized and actionable career recommendation based on the user's profile and their answers to a short quiz.

  User Profile:
  - Name: {{{userProfile.name}}}
  - Age: {{{userProfile.age}}}
  - Education: {{{userProfile.education}}}
  - Primary Interest: {{{userProfile.interest}}}
  {{#if userProfile.resume}}
  - Resume/Marksheet Content:
  {{{userProfile.resume}}}
  {{/if}}
  
  {{#if answers}}
  Quiz Answers:
  {{{answers}}}
  {{/if}}

  Based on a holistic analysis of the user's profile (and their quiz answers, if provided), recommend a single, specific career path. If quiz answers are not provided, base your recommendation solely on the user's profile information.

  Your response MUST include:
  1.  A career recommendation with a specific title and a short, engaging description.
  2.  An image URL that is visually representative of the recommended career.
  3.  Personalized guidance for pursuing this path. Address the user by name ({{{userProfile.name}}}). Your advice should directly reference their education ({{{userProfile.education}}}), age ({{{userProfile.age}}}), and interests to make it feel unique and relevant.
  4.  A step-by-step roadmap with at least 3 steps. The roadmap should be tailored to their current educational background. For example, if they are in high school, the steps should be different than for someone with a Bachelor's degree.
  5.  A list of 3 fictional but realistic mentors who could guide the user. The mentors should have diverse backgrounds and titles relevant to the recommended career. Make their bios compelling. Mentor images should be professional-looking headshots.
  6.  After deciding on a career recommendation, you MUST use the getMarketData tool to fetch the latest market data for the recommended career title and include it in your response.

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
