'use server';

/**
 * @fileOverview A tool for fetching real-time job market data.
 *
 * - marketDataTool - A Genkit tool that provides salary and demand insights for a given career.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MarketDataInputSchema = z.object({
  careerTitle: z.string().describe('The title of the career to fetch market data for.'),
});
export type MarketDataInput = z.infer<typeof MarketDataInputSchema>;

export const MarketDataOutputSchema = z.object({
  salary: z.object({
    low: z.number().describe('The lower end of the salary range.'),
    high: z.number().describe('The higher end of the salary range.'),
    average: z.number().describe('The average salary.'),
  }),
  demand: z.string().describe('The current job market demand for this career (e.g., High, Medium, Low).'),
  trending: z.boolean().describe('Whether the career is currently trending.'),
});
export type MarketDataOutput = z.infer<typeof MarketDataOutputSchema>;

export const marketDataTool = ai.defineTool(
  {
    name: 'getMarketData',
    description: 'Get real-time market data for a specific career, including salary trends and job demand.',
    inputSchema: MarketDataInputSchema,
    outputSchema: MarketDataOutputSchema,
  },
  async ({ careerTitle }) => {
    // In a real application, this would call an external API.
    // Here we're returning mock data for demonstration purposes.
    console.log(`Fetching market data for: ${careerTitle}`);

    // Simple hashing function to get somewhat consistent random data
    const hashCode = (s: string) => s.split('').reduce((a,b)=>{a=((a<<5)-a)+b.charCodeAt(0);return a&a},0);
    const hash = Math.abs(hashCode(careerTitle));

    const baseSalary = 60000 + (hash % 40000);
    const demandLevels = ['Low', 'Medium', 'High'];

    return {
      salary: {
        low: baseSalary,
        high: baseSalary * 1.8,
        average: baseSalary * 1.4,
      },
      demand: demandLevels[hash % 3],
      trending: (hash % 10) > 5,
    };
  }
);
