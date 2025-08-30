// Prioritize emergency alerts for real-time display using AI.

'use server';

/**
 * @fileOverview This file defines a Genkit flow for prioritizing emergency alerts.
 *
 * - prioritizeEmergencyAlerts - A function that prioritizes a list of emergency alerts.
 * - PrioritizeEmergencyAlertsInput - The input type for the prioritizeEmergencyAlerts function.
 * - PrioritizeEmergencyAlertsOutput - The output type for the prioritizeEmergencyAlerts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmergencyAlertSchema = z.object({
  id: z.string().describe('Unique identifier for the alert.'),
  message: z.string().describe('The content of the emergency alert.'),
  severity: z
    .enum(['low', 'medium', 'high'])
    .describe('The severity level of the alert.'),
  location: z.string().optional().describe('The location of the emergency.'),
  timestamp: z.string().describe('The timestamp of when the alert was issued.'),
});

export type EmergencyAlert = z.infer<typeof EmergencyAlertSchema>;

const PrioritizeEmergencyAlertsInputSchema = z.object({
  alerts: z
    .array(EmergencyAlertSchema)
    .describe('An array of emergency alerts to prioritize.'),
});

export type PrioritizeEmergencyAlertsInput = z.infer<
  typeof PrioritizeEmergencyAlertsInputSchema
>;

const PrioritizeEmergencyAlertsOutputSchema = z.object({
  prioritizedAlerts: z
    .array(EmergencyAlertSchema)
    .describe('The prioritized array of emergency alerts.'),
});

export type PrioritizeEmergencyAlertsOutput = z.infer<
  typeof PrioritizeEmergencyAlertsOutputSchema
>;

export async function prioritizeEmergencyAlerts(
  input: PrioritizeEmergencyAlertsInput
): Promise<PrioritizeEmergencyAlertsOutput> {
  return prioritizeEmergencyAlertsFlow(input);
}

const prioritizeEmergencyAlertsPrompt = ai.definePrompt({
  name: 'prioritizeEmergencyAlertsPrompt',
  input: {schema: PrioritizeEmergencyAlertsInputSchema},
  output: {schema: PrioritizeEmergencyAlertsOutputSchema},
  prompt: `You are an AI assistant designed to prioritize emergency alerts for a real-time display.

Given the following list of emergency alerts, prioritize them based on their severity, relevance to the user, and recency.

Return the alerts in an array, with the most critical alerts appearing first.

Do not omit or change any of the alerts, simply reorder them.

Here are the emergency alerts:

{{#each alerts}}
  - ID: {{this.id}}
    Message: {{this.message}}
    Severity: {{this.severity}}
    Location: {{this.location}}
    Timestamp: {{this.timestamp}}
{{/each}}`,
});

const prioritizeEmergencyAlertsFlow = ai.defineFlow(
  {
    name: 'prioritizeEmergencyAlertsFlow',
    inputSchema: PrioritizeEmergencyAlertsInputSchema,
    outputSchema: PrioritizeEmergencyAlertsOutputSchema,
  },
  async input => {
    const {output} = await prioritizeEmergencyAlertsPrompt(input);
    return output!;
  }
);
