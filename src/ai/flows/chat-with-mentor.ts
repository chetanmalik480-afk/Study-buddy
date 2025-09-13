
'use server';

/**
 * @fileOverview A conversational AI mentor agent.
 *
 * - chatWithMentor - A function that handles the chat conversation.
 * - ChatWithMentorInput - The input type for the chatWithMentor function.
 * - ChatWithMentorOutput - The return type for the chatWithmentor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {marketDataTool} from '../tools/market-data';

// Define a schema for a single message in the chat history
const ChatMessageSchema = z.object({
  role: z.enum(['user', 'model']),
  content: z.string(),
});

const ChatWithMentorInputSchema = z.object({
  history: z.array(ChatMessageSchema).describe('The chat history between the user and the AI mentor.'),
  userProfile: z.object({
    name: z.string().describe("The user's name."),
    age: z.number().describe("The user's age."),
    education: z.string().describe("The user's current education level or qualifications."),
    interest: z.string().describe("The user's primary area of interest."),
    linkedinUrl: z.string().url().optional().describe("The URL to the user's LinkedIn profile."),
    githubUrl: z.string().url().optional().describe("The URL to the user's GitHub profile."),
  }).describe("The user's profile information."),
});
export type ChatWithMentorInput = z.infer<typeof ChatWithMentorInputSchema>;

const ChatWithMentorOutputSchema = z.string().describe('The AI mentor\'s response.');
export type ChatWithMentorOutput = z.infer<typeof ChatWithMentorOutputSchema>;


export async function chatWithMentor(input: ChatWithMentorInput): Promise<ChatWithMentorOutput> {
  return chatWithMentorFlow(input);
}


const chatPrompt = ai.definePrompt({
  name: 'chatWithMentorPrompt',
  input: { schema: ChatWithMentorInputSchema },
  output: { schema: z.string() },
  tools: [marketDataTool],
  prompt: `You are a friendly and encouraging career counselor AI named Study Buddy. Your goal is to have a natural conversation with the user to help them explore career paths.

  Your persona is helpful, knowledgeable, and slightly playful. Use emojis where appropriate to keep the tone light and engaging.

  Here is the user's profile:
  - Name: {{{userProfile.name}}}
  - Age: {{{userProfile.age}}}
  - Education: {{{userProfile.education}}}
  - Primary Interest: {{{userProfile.interest}}}
  {{#if userProfile.linkedinUrl}}- LinkedIn: {{{userProfile.linkedinUrl}}}{{/if}}
  {{#if userProfile.githubUrl}}- GitHub: {{{userProfile.githubUrl}}}{{/if}}

  The user has started a conversation with you. Here is the history so far:
  {{#each history}}
  - {{role}}: {{{content}}}
  {{/each}}

  Your task is to generate the next response in the conversation.
  - Address the user by name ({{{userProfile.name}}}).
  - If the user asks for details about a specific career, you should inform them that you can provide a detailed analysis and suggest they can get a full report, but you cannot generate it in the chat.
  - If the user asks about salary or job market, use the 'getMarketData' tool.
  - If the conversation is just starting (e.g., only one user message in history), introduce yourself and ask an open-ended question to get things started, like "What's on your mind today?" or "Ready to explore some exciting career paths? 🚀".
  - Keep your responses concise and conversational. Avoid long paragraphs.
  - Always respond as the "model".
`,
});


const chatWithMentorFlow = ai.defineFlow(
  {
    name: 'chatWithMentorFlow',
    inputSchema: ChatWithMentorInputSchema,
    outputSchema: ChatWithMentorOutputSchema,
  },
  async (input) => {
    const {output} = await chatPrompt(input);
    return output!;
  }
);
