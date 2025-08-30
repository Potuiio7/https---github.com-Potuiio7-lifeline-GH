import { config } from 'dotenv';
config();

import '@/ai/flows/prioritize-emergency-alerts.ts';
import '@/ai/flows/summarize-incident-reports.ts';
import '@/ai/flows/chatbot.ts';
