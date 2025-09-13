import { config } from 'dotenv';
config();

import '@/ai/flows/analyze-quiz-answers.ts';
import '@/ai/tools/market-data.ts';
import '@/ai/flows/get-career-details.ts';
import '@/ai/flows/chat-with-mentor.ts';
import '@/ai/flows/translate-content.ts';
