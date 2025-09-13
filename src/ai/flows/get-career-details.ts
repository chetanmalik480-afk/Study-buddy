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

// Re-using the same output schema as the main quiz analysis flow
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


export async function getCareerDetails(input: GetCareerDetailsInput): Promise<GetCareerDetailsOutput> {
  return getCareerDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getCareerDetailsPrompt',
  input: {schema: GetCareerDetailsInputSchema},
  output: {schema: z.custom<GetCareerDetailsOutput>()},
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
    outputSchema: z.custom<GetCareerDetailsOutput>(),
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
