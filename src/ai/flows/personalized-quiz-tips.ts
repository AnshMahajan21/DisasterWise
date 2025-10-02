'use server';

/**
 * @fileOverview Generates personalized disaster preparedness tips based on quiz responses.
 *
 * - generatePersonalizedTips - A function that generates personalized disaster preparedness tips.
 * - PersonalizedTipsInput - The input type for the generatePersonalizedTips function.
 * - PersonalizedTipsOutput - The return type for the generatePersonalizedTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedTipsInputSchema = z.object({
  quizResponses: z
    .array(z.object({
      question: z.string().describe('The quiz question.'),
      answer: z.string().describe('The user\'s answer to the question.'),
      isCorrect: z.boolean().describe('Whether the answer was correct.'),
    }))
    .describe('An array of quiz questions, answers, and correctness.'),
  userLocation: z.string().describe('The user\'s location (e.g., city, state).'),
});
export type PersonalizedTipsInput = z.infer<typeof PersonalizedTipsInputSchema>;

const PersonalizedTipsOutputSchema = z.object({
  personalizedTips: z.array(z.string()).describe('Personalized tips for disaster preparedness based on quiz responses.'),
});
export type PersonalizedTipsOutput = z.infer<typeof PersonalizedTipsOutputSchema>;

export async function generatePersonalizedTips(input: PersonalizedTipsInput): Promise<PersonalizedTipsOutput> {
  return personalizedTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedTipsPrompt',
  input: {schema: PersonalizedTipsInputSchema},
  output: {schema: PersonalizedTipsOutputSchema},
  prompt: `You are an expert in disaster preparedness. You will generate personalized tips for a student based on their quiz responses and location.

  Location: {{userLocation}}

  Here are the quiz responses:
  {{#each quizResponses}}
  Question: {{{question}}}
  Answer: {{{answer}}}
  Correct: {{isCorrect}}
  {{/each}}

  Based on these responses, identify areas where the student needs to improve their disaster preparedness knowledge and provide specific, actionable tips. Focus on incorrect answers and areas relevant to their location. Limit tips to areas where the student got the answer wrong.
  Return an array of strings.
  `,
});

const personalizedTipsFlow = ai.defineFlow(
  {
    name: 'personalizedTipsFlow',
    inputSchema: PersonalizedTipsInputSchema,
    outputSchema: PersonalizedTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
