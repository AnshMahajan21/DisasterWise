'use server';

/**
 * @fileOverview Generates a personalized emergency plan based on user location and identified risks.
 *
 * - generateEmergencyPlan - A function that generates the emergency plan.
 * - EmergencyPlanInput - The input type for the generateEmergencyPlan function.
 * - EmergencyPlanOutput - The return type for the generateEmergencyPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmergencyPlanInputSchema = z.object({
  location: z.string().describe('The user\u2019s current location.'),
  identifiedRisks: z.string().describe('The risks identified in the user\u2019s area.'),
});
export type EmergencyPlanInput = z.infer<typeof EmergencyPlanInputSchema>;

const EmergencyPlanOutputSchema = z.object({
  evacuationRoutes: z.string().describe('A step-by-step description of suggested evacuation routes from the user\'s location.'),
  emergencyKitSuggestions: z.string().describe('Suggestions for items to include in an emergency kit.'),
  additionalSafetyTips: z.string().describe('Any additional safety tips based on location and risks.'),
  mapQuery: z.string().describe('A 2-word map search query for an evacuation route from the location. e.g., "evacuation route"')
});
export type EmergencyPlanOutput = z.infer<typeof EmergencyPlanOutputSchema>;

export async function generateEmergencyPlan(input: EmergencyPlanInput): Promise<EmergencyPlanOutput> {
  return emergencyPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'emergencyPlanPrompt',
  input: {schema: EmergencyPlanInputSchema},
  output: {schema: EmergencyPlanOutputSchema},
  prompt: `You are an AI assistant designed to generate personalized emergency plans for users based on their location and identified risks.

Location: {{{location}}}
Identified Risks: {{{identifiedRisks}}}

Based on the user's location and the identified risks, generate an emergency plan. 
- For evacuation routes, provide a clear, step-by-step description for evacuating the area.
- Include suggestions for items in an emergency kit.
- Provide any additional safety tips.
- Provide a 2-word map search query for a visual evacuation route.`,
});

const emergencyPlanFlow = ai.defineFlow(
  {
    name: 'emergencyPlanFlow',
    inputSchema: EmergencyPlanInputSchema,
    outputSchema: EmergencyPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
