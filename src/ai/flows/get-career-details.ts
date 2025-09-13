'use server';

/**
 * @fileOverview An AI agent for generating detailed career information.
 *
 * - getCareerDetails - A function that provides a detailed breakdown of a specific career, personalized to a user's profile.
 * - GetCareerDetailsInput - The input type for the getCareerDetails function.
 * - GetCareerDetailsOutput - The return type for the getCareerDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { marketDataTool } from '@/ai/tools/market-data';
import type { AnalyzeQuizAnswersOutput } from './analyze-quiz-answers';

// Re-using the same output type as the main quiz analysis flow
// to allow re-use of the ResultsScreen component.
export type GetCareerDetailsOutput = AnalyzeQuizAnswersOutput;

const GetCareerDetailsInputSchema = z.object({
  careerTitle: z.string().describe("The title of the career to get details for."),
  userProfile: z.object({
    name: z.string().describe("The user's name."),
    age: z.number().describe("The user's age."),
    education: z.string().describe("The user's current education level or qualifications."),
    interest: z.string().describe("The user's primary area of interest."),
    photo: z.string().optional().describe("A data URI of the user's profile photo."),
    resume: z.string().optional().describe("The text content of the user's resume or marksheet."),
  }).describe("The user's profile information."),
});
export type GetCareerDetailsInput = z.infer<typeof GetCareerDetailsInputSchema>;

// Define a strict output schema to ensure the AI returns the correct structure.
const GetCareerDetailsOutputSchema = z.object({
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
    marketData: z.object({
        salary: z.object({
            low: z.number().describe('The lower end of the salary range.'),
            high: z.number().describe('The higher end of the salary range.'),
            average: z.number().describe('The average salary.'),
        }),
        demand: z.string().describe('The current job market demand for this career (e.g., High, Medium, Low).'),
        trending: z.boolean().describe('Whether the career is currently trending.'),
    }).optional().describe('The market data for the recommended career.'),
});


export async function getCareerDetails(input: GetCareerDetailsInput): Promise<GetCareerDetailsOutput> {
  return getCareerDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getCareerDetailsPrompt',
  input: {schema: GetCareerDetailsInputSchema},
  output: {schema: GetCareerDetailsOutputSchema},
  tools: [marketDataTool],
  prompt: `You are a friendly and encouraging career counselor AI named Study Buddy. Your goal is to provide a detailed, personalized, and actionable overview for a specific career path based on the user's profile.

  Career to Detail: {{{careerTitle}}}

  User Profile:
  - Name: {{{userProfile.name}}}
  - Age: {{{userProfile.age}}}
  - Education: {{{userProfile.education}}}
  - Primary Interest: {{{userProfile.interest}}}
  {{#if userProfile.resume}}
  - Resume/Marksheet Content:
  {{{userProfile.resume}}}
  {{/if}}

  Your response MUST include:
  1.  The specified career title ("{{{careerTitle}}}") and a short, engaging description.
  2.  An image URL that is visually representative of this career.
  3.  Personalized guidance for pursuing this path. Address the user by name ({{{userProfile.name}}}). Your advice should directly reference their education ({{{userProfile.education}}}), age ({{{userProfile.age}}}), and interests to make it feel unique and relevant to the "{{{careerTitle}}}" path.
  4.  A step-by-step roadmap with at least 3 steps to pursue "{{{careerTitle}}}". The roadmap should be tailored to their current educational background.
  5.  A list of 3 fictional but realistic mentors who could guide the user in the "{{{careerTitle}}}" field. The mentors should have diverse backgrounds and titles relevant to the career. Make their bios compelling. Mentor images should be professional-looking headshots.
  6.  You MUST use the getMarketData tool to fetch the latest market data for "{{{careerTitle}}}" and include it in your response.

  Your final response must be a single, valid JSON object that conforms to the output schema.
  `,
});

const getCareerDetailsFlow = ai.defineFlow(
  {
    name: 'getCareerDetailsFlow',
    inputSchema: GetCareerDetailsInputSchema,
    outputSchema: GetCareerDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
