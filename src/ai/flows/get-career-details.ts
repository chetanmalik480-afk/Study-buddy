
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
    linkedinUrl: z.string().url().optional().describe("The URL to the user's LinkedIn profile."),
    githubUrl: z.string().url().optional().describe("The URL to the user's GitHub profile."),
  }).describe("The user's profile information."),
});
export type GetCareerDetailsInput = z.infer<typeof GetCareerDetailsInputSchema>;

const RoadmapItemSchema = z.object({
    id: z.string().describe("A unique ID for the roadmap item (e.g., 'skill-python')."),
    title: z.string().describe("The title of the roadmap item (e.g., 'Learn Python Basics')."),
    description: z.string().describe("A brief description of the item."),
});

// Define a strict output schema to ensure the AI returns the correct structure.
const GetCareerDetailsOutputSchema = z.object({
    careerRecommendation: z.object({
        title: z.string().describe('The title of the recommended career.'),
        description: z.string().describe('A short description of the recommended career.'),
        imageUrl: z.string().url().describe('An image URL representing the recommended career. Must be a picsum.photos URL in the format https://picsum.photos/seed/{seed}/1200/800.'),
        guidance: z.string().describe('General guidance and advice for pursuing this career path, personalized to the user\'s profile.'),
        skillGapAnalysis: z.string().describe("A concise summary of the key skills the user is missing for this career, based on their resume/profile (e.g., 'You seem to have a good foundation, but you'll need to learn: Machine Learning, SQL')."),
        roadmap: z.array(z.object({
            phase: z.string().describe("The title of the timeline phase (e.g., 'Months 1-3: Foundational Skills')."),
            description: z.string().describe("A brief overview of what to focus on during this phase."),
            skills: z.array(RoadmapItemSchema).describe("A list of key skills to learn in this phase."),
            courses: z.array(RoadmapItemSchema).describe("A list of recommended courses or learning resources."),
            projects: z.array(RoadmapItemSchema).describe("A list of suggested projects to build."),
            internships: z.array(RoadmapItemSchema).describe("A list of goals or types of internships to look for."),
            certificates: z.array(RoadmapItemSchema).describe("A list of relevant certificates to earn."),
        })).describe('A step-by-step roadmap timeline to achieve the recommended career, tailored to the user\'s education and interests.'),
        mentors: z.array(z.object({
            name: z.string().describe("The mentor's name."),
            title: z.string().describe("The mentor's current title or role."),
            bio: z.string().describe("A short biography of the mentor, highlighting their experience related to the recommended career."),
            imageUrl: z.string().url().describe("A URL for the mentor's profile picture. Must be a picsum.photos URL in the format https://picsum.photos/seed/{seed}/200/200."),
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
        marketAnalysis: z.string().describe("A short, dynamic sentence summarizing the market outlook, e.g., 'Companies like Google and Meta are actively hiring, with a 15% growth outlook this year.'"),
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
  {{#if userProfile.linkedinUrl}}
  - LinkedIn: {{{userProfile.linkedinUrl}}}
  {{/if}}
  {{#if userProfile.githubUrl}}
  - GitHub: {{{userProfile.githubUrl}}}
  {{/if}}

  Your response MUST include:
  1.  The specified career title ("{{{careerTitle}}}") and a short, engaging description.
  2.  An image URL that is visually representative of this career. This MUST be a valid URL from picsum.photos, formatted as 'https://picsum.photos/seed/{a-random-word-or-number}/1200/800'.
  3.  Personalized guidance for pursuing this path. Address the user by name ({{{userProfile.name}}}). Your advice should directly reference their education ({{{userProfile.education}}}), age ({{{userProfile.age}}}), and interests to make it feel unique and relevant to the "{{{careerTitle}}}" path.
  4.  A concise 'skillGapAnalysis'. If a resume is provided, compare the skills in the resume to the skills required for the "{{{careerTitle}}}" career. Also consider their GitHub profile if provided. Summarize the most important missing skills in a friendly and encouraging tone. For example: "For a Data Scientist role, you're missing key skills like: Machine Learning & SQL." If no resume is provided, base the gap analysis on their education and interest.
  5.  A detailed, timeline-based roadmap with at least 2-3 phases (e.g., Months 1-3, Months 4-6, Year 1). Each phase must contain specific, actionable items for each of these categories: 'skills', 'courses', 'projects', 'internships', and 'certificates'. Each item within these categories must have a unique 'id', a 'title', and a 'description'. The roadmap should be tailored to their current educational background.
  6.  A list of 3 fictional but realistic mentors who could guide the user in the "{{{careerTitle}}}" field. The mentors should have diverse backgrounds and titles relevant to the career. Make their bios compelling. Mentor images MUST be valid URLs from picsum.photos, formatted as 'https://picsum.photos/seed/{a-random-word-or-number}/200/200'.
  7.  You MUST use the getMarketData tool to fetch the latest market data for "{{{careerTitle}}}". Based on the tool's output, you MUST generate a 'marketAnalysis' sentence that summarizes the outlook (e.g., 'Companies like Google and Meta are actively hiring, with a 15% growth outlook this year.'). Include this analysis in the 'marketData' section of your response.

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
