
'use server';

/**
 * @fileOverview Generates a personalized emergency plan based on user location and identified risks in India.
 *
 * - generateEmergencyPlan - A function that generates the emergency plan.
 * - EmergencyPlanInput - The input type for the generateEmergencyPlan function.
 * - EmergencyPlanOutput - The return type for the generateEmergencyPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EmergencyPlanInputSchema = z.object({
  location: z.string().describe('The user\u2019s current location in India.'),
  pincode: z.string().describe('The user\u2019s 6-digit pincode in India.'),
  identifiedRisks: z.string().describe('The risks identified in the user\u2019s area.'),
});
export type EmergencyPlanInput = z.infer<typeof EmergencyPlanInputSchema>;

const EmergencyPlanOutputSchema = z.object({
  evacuationRoutes: z.array(z.string()).describe('An array of step-by-step suggested evacuation routes from the user\'s location in India. Use markdown bold (**) to emphasize key words.'),
  emergencyKitSuggestions: z.string().describe('Suggestions for items to include in an emergency kit, relevant to India.'),
  emergencyContacts: z.string().describe('A list of relevant national and local emergency contact numbers for the identified risks and pincode in India (e.g., NDRF, Fire, Medical, local police).'),
  additionalSafetyTips: z.string().describe('Any additional safety tips based on location and risks within India.'),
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
  prompt: `You are an AI assistant designed to generate personalized emergency plans for users located in India, based on their location, pincode, and identified risks.

Location: {{{location}}}
Pincode: {{{pincode}}}
Identified Risks: {{{identifiedRisks}}}

Based on the user's location within India and the identified risks, generate a relevant emergency plan. 
- For evacuation routes, provide a clear, step-by-step description for evacuating the area, considering Indian context (e.g., local landmarks, types of roads). Return this as an array of strings, where each string is one step. Use markdown bold syntax (**word**) to highlight the most important keywords in each step.
- Include suggestions for items in an emergency kit relevant to an Indian household.
- Provide a list of relevant national and local emergency contact numbers. Crucially, include local contacts like the district police, fire station, or disaster management office specific to the provided pincode in India.
- Provide any additional safety tips specific to the location and risks in India.
- Provide a 2-word map search query for a visual evacuation route (e.g., "evacuation route", "safe shelter").`,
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

    