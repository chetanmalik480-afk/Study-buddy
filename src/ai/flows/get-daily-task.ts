'use server';

/**
 * @fileOverview An AI agent for generating a daily learning task.
 *
 * - getDailyTask - A function that generates a small, actionable learning task for a given career.
 * - GetDailyTaskInput - The input type for the getDailyTask function.
 * - GetDailyTaskOutput - The return type for the getDailyTask function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetDailyTaskInputSchema = z.object({
  careerTitle: z.string().describe("The career path the user is pursuing."),
});
export type GetDailyTaskInput = z.infer<typeof GetDailyTaskInputSchema>;


const GetDailyTaskOutputSchema = z.object({
    taskTitle: z.string().describe("A short, engaging title for the daily task. For example, '5-Minute Python Primer'."),
    taskDescription: z.string().describe("A one-sentence description of the task. For example, 'Watch a short video on Python\'s basic syntax.'"),
});
export type GetDailyTaskOutput = z.infer<typeof GetDailyTaskOutputSchema>;


export async function getDailyTask(input: GetDailyTaskInput): Promise<GetDailyTaskOutput> {
  return getDailyTaskFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getDailyTaskPrompt',
  input: {schema: GetDailyTaskInputSchema},
  output: {schema: GetDailyTaskOutputSchema},
  prompt: `You are an AI that generates a single, small, actionable, and motivating daily learning task for a user pursuing a specific career.

  The user is on a career path of: {{{careerTitle}}}

  Generate a task that can be completed in 5-15 minutes. It should be a concrete action, like "Watch a specific type of video," "Read an article about a concept," or "Write 3 lines of code."

  Your response MUST be a valid JSON object that conforms to the output schema.
  `,
});

const getDailyTaskFlow = ai.defineFlow(
  {
    name: 'getDailyTaskFlow',
    inputSchema: GetDailyTaskInputSchema,
    outputSchema: GetDailyTaskOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
