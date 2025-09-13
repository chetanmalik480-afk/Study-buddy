'use server';
/**
 * @fileOverview An AI flow for translating UI content.
 *
 * - translateContent - A function that translates a JSON object of strings to a target language.
 * - TranslateContentInput - The input type for the translateContent function.
 * - TranslateContentOutput - The return type for the translateContent function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { defaultTextContentSchema } from '@/lib/text-content';

const TranslateContentInputSchema = z.object({
  content: defaultTextContentSchema.describe("The JSON object of text content to be translated."),
  targetLanguage: z.string().describe("The target language code (e.g., 'es' for Spanish, 'fr' for French)."),
});
export type TranslateContentInput = z.infer<typeof TranslateContentInputSchema>;

// The output will be the same shape as the input
export type TranslateContentOutput = z.infer<typeof defaultTextContentSchema>;

export async function translateContent(input: TranslateContentInput): Promise<TranslateContentOutput> {
  return translateContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'translateContentPrompt',
  input: { schema: TranslateContentInputSchema },
  output: { schema: defaultTextContentSchema },
  prompt: `Translate the following JSON object of UI text from English to the target language: {{{targetLanguage}}}.

  IMPORTANT:
  - You MUST return a valid JSON object that perfectly matches the original schema.
  - Do NOT translate any placeholder variables enclosed in curly braces (e.g., {name}, {interest}, {completed}, {total}). Keep them exactly as they are in the translated strings.
  - The keys of the JSON object must NOT be translated. Only translate the string values.

  JSON to translate:
  {{{json content}}}

  Your final response must be only the translated JSON object.
  `,
});

const translateContentFlow = ai.defineFlow(
  {
    name: 'translateContentFlow',
    inputSchema: TranslateContentInputSchema,
    outputSchema: defaultTextContentSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
