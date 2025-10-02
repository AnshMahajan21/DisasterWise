'use server';

/**
 * @fileOverview Personalized risk assessment flow using Genkit.
 *
 * This file defines a Genkit flow for assessing personalized disaster risks based on user location data.
 * - personalizedRiskAssessment - A function that takes location data and returns a risk assessment.
 * - PersonalizedRiskAssessmentInput - The input type for the personalizedRiskAssessment function.
 * - PersonalizedRiskAssessmentOutput - The return type for the personalizedRiskAssessment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedRiskAssessmentInputSchema = z.object({
  location: z.string().describe('The location of the user, e.g., address or zip code.'),
});
export type PersonalizedRiskAssessmentInput = z.infer<typeof PersonalizedRiskAssessmentInputSchema>;

const PersonalizedRiskAssessmentOutputSchema = z.object({
  risks: z
    .string()
    .describe(
      'A summary of potential disaster risks specific to the provided location. Include types of disasters that are possible.'
    ),
});
export type PersonalizedRiskAssessmentOutput = z.infer<typeof PersonalizedRiskAssessmentOutputSchema>;

export async function personalizedRiskAssessment(
  input: PersonalizedRiskAssessmentInput
): Promise<PersonalizedRiskAssessmentOutput> {
  return personalizedRiskAssessmentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedRiskAssessmentPrompt',
  input: {schema: PersonalizedRiskAssessmentInputSchema},
  output: {schema: PersonalizedRiskAssessmentOutputSchema},
  prompt: `You are an AI assistant designed to identify potential disaster risks for a given location.

  Based on the provided location, identify potential disaster risks specific to the area.

  Location: {{{location}}}

  Respond with a summary of the potential risks for the specified location.  Be specific about types of disasters that are possible.`,
});

const personalizedRiskAssessmentFlow = ai.defineFlow(
  {
    name: 'personalizedRiskAssessmentFlow',
    inputSchema: PersonalizedRiskAssessmentInputSchema,
    outputSchema: PersonalizedRiskAssessmentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
