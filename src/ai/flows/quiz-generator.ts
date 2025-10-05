'use server';

/**
 * @fileOverview Generates a quiz based on the content of a learning module.
 *
 * - generateQuiz - A function that generates a 5-question quiz.
 * - GenerateQuizInput - The input type for the generateQuiz function.
 * - GenerateQuizOutput - The return type for the generateQuiz function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const QuestionSchema = z.object({
  question: z.string().describe('The quiz question.'),
  options: z.array(z.string()).length(4).describe('An array of 4 possible answers.'),
  correctAnswer: z.string().describe('The correct answer from the options.'),
  explanation: z.string().describe('A brief explanation of why the answer is correct.'),
});

export const GenerateQuizInputSchema = z.object({
  moduleTitle: z.string().describe('The title of the learning module.'),
  moduleContent: z
    .object({
      before: z.array(z.string()),
      during: z.array(z.string()),
      after: z.array(z.string()),
    })
    .describe('The content of the learning module, divided into "before", "during", and "after" sections.'),
});
export type GenerateQuizInput = z.infer<typeof GenerateQuizInputSchema>;

export const GenerateQuizOutputSchema = z.object({
  questions: z.array(QuestionSchema).length(5).describe('An array of 5 generated quiz questions.'),
});
export type GenerateQuizOutput = z.infer<typeof GenerateQuizOutputSchema>;

export async function generateQuiz(input: GenerateQuizInput): Promise<GenerateQuizOutput> {
  return quizGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'quizGeneratorPrompt',
  input: { schema: GenerateQuizInputSchema },
  output: { schema: GenerateQuizOutputSchema },
  prompt: `You are an expert in creating educational content for disaster preparedness. Your task is to generate a 5-question multiple-choice quiz based on the provided learning module content.

Module Title: {{{moduleTitle}}}

Module Content:
Before:
{{#each moduleContent.before}}
- {{{this}}}
{{/each}}

During:
{{#each moduleContent.during}}
- {{{this}}}
{{/each}}

After:
{{#each moduleContent.after}}
- {{{this}}}
{{/each}}

Please generate 5 multiple-choice questions. Each question must have exactly 4 options. Ensure the questions cover the "before," "during," and "after" sections of the content. For each question, provide the question text, a list of 4 options, identify the correct answer, and provide a brief explanation for why the answer is correct.
`,
});

const quizGeneratorFlow = ai.defineFlow(
  {
    name: 'quizGeneratorFlow',
    inputSchema: GenerateQuizInputSchema,
    outputSchema: GenerateQuizOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
