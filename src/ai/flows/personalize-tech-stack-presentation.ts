// 'use server'

/**
 * @fileOverview AI flow to personalize the presentation of a developer's tech stack based on their resume content.
 *
 * - personalizeTechStackPresentation - A function that takes resume content as input and returns a personalized tech stack presentation.
 * - PersonalizeTechStackInput - The input type for the personalizeTechStackPresentation function.
 * - PersonalizeTechStackOutput - The return type for the personalizeTechStackPresentation function.
 */

'use server';

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeTechStackInputSchema = z.object({
  resumeContent: z
    .string()
    .describe("The full text content of the developer's resume."),
});
export type PersonalizeTechStackInput = z.infer<
  typeof PersonalizeTechStackInputSchema
>;

const PersonalizeTechStackOutputSchema = z.object({
  personalizedStack: z
    .string()
    .describe(
      'A personalized presentation of the developer tech stack, highlighting relevant skills and experience from the resume.'
    ),
});
export type PersonalizeTechStackOutput = z.infer<
  typeof PersonalizeTechStackOutputSchema
>;

export async function personalizeTechStackPresentation(
  input: PersonalizeTechStackInput
): Promise<PersonalizeTechStackOutput> {
  return personalizeTechStackFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeTechStackPrompt',
  input: {schema: PersonalizeTechStackInputSchema},
  output: {schema: PersonalizeTechStackOutputSchema},
  prompt: `You are an AI expert in resume analysis and tech stack presentation.

  Given the content of a developer's resume, your goal is to create a personalized presentation of their tech stack.
  Highlight the most relevant skills and experience for potential employers or collaborators.

  Resume Content: {{{resumeContent}}}

  Personalized Tech Stack Presentation:`, // Removed the word 'output'
});

const personalizeTechStackFlow = ai.defineFlow(
  {
    name: 'personalizeTechStackFlow',
    inputSchema: PersonalizeTechStackInputSchema,
    outputSchema: PersonalizeTechStackOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
