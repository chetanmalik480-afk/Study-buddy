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

const MarketDataOutputSchema = z.object({
  salary: z.object({
    low: z.number().describe('The lower end of the salary range.'),
    high: z.number().describe('The higher end of the salary range.'),
    average: z.number().describe('The average salary.'),
  }),
  demand: z.string().describe('The current job market demand for this career (e.g., High, Medium, Low).'),
  trending: z.boolean().describe('Whether the career is currently trending.'),
  marketAnalysis: z.string().describe("A short, dynamic sentence summarizing the market outlook, e.g., 'Companies like Google and Meta are actively hiring, with a 15% growth outlook this year.'"),
});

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
    const companies = ['Google', 'Amazon', 'Microsoft', 'Netflix', 'Apple', 'Meta', 'Tesla', 'NVIDIA'];
    const growth = 5 + (hash % 25);

    const hiringCompanies = [companies[hash % companies.length], companies[(hash + 1) % companies.length]];


    return {
      salary: {
        low: baseSalary,
        high: baseSalary * 1.8,
        average: baseSalary * 1.4,
      },
      demand: demandLevels[hash % 3],
      trending: (hash % 10) > 5,
      marketAnalysis: `Companies like ${hiringCompanies.join(' and ')} are actively hiring, with a ${growth}% growth outlook this year.`,
    };
  }
);
