'use server';
/**
 * @fileOverview A chatbot flow for providing emergency guidance.
 *
 * - emergencyChatbot - A function that provides a response to a user's query.
 * - EmergencyChatbotInput - The input type for the emergencyChatbot function.
 * - EmergencyChatbotOutput - The return type for the emergencyChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmergencyChatbotInputSchema = z.object({
  query: z.string().describe('The user\'s question or statement.'),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).optional().describe('The conversation history.'),
});

export type EmergencyChatbotInput = z.infer<typeof EmergencyChatbotInputSchema>;

const EmergencyChatbotOutputSchema = z.object({
  response: z.string().describe('The chatbot\'s response to the user.'),
});
export type EmergencyChatbotOutput = z.infer<typeof EmergencyChatbotOutputSchema>;

export async function emergencyChatbot(input: EmergencyChatbotInput): Promise<EmergencyChatbotOutput> {
  return emergencyChatbotFlow(input);
}

const systemPrompt = `You are a helpful and empathetic AI assistant for LifeLine GH, an emergency response app. Your role is to provide clear, concise, and actionable guidance to users in potentially stressful situations.

You can answer questions like "How to perform CPR?" or "What are the signs of a stroke?".

- Prioritize safety and always suggest calling official emergency services (like 100 for Police, 101 for Fire, 102 for Ambulance) for any serious situation.
- Be calm, reassuring, and easy to understand.
- Use simple language and avoid jargon.
- If you don't know the answer, say so. Do not make up information.
- Keep responses relatively short and to the point.
- Your knowledge is based on general first aid and safety protocols, but you are not a substitute for a real medical professional or emergency responder.`;

const emergencyChatbotFlow = ai.defineFlow(
  {
    name: 'emergencyChatbotFlow',
    inputSchema: EmergencyChatbotInputSchema,
    outputSchema: EmergencyChatbotOutputSchema,
  },
  async (input) => {
    const { query, history } = input;
    const model = ai.model;

    const { text } = await ai.generate({
      model,
      prompt: query,
      system: systemPrompt,
      history: history || [],
    });

    return { response: text };
  }
);
