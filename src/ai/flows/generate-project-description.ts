'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating project descriptions from a basic outline.
 *
 * generateProjectDescription - A function that generates a project description.
 * GenerateProjectDescriptionInput - The input type for the generateProjectDescription function.
 * GenerateProjectDescriptionOutput - The return type for the generateProjectDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProjectDescriptionInputSchema = z.object({
  projectOutline: z
    .string()
    .describe('A brief outline of the project, including its goals, technologies used, and key features.'),
});
export type GenerateProjectDescriptionInput = z.infer<typeof GenerateProjectDescriptionInputSchema>;

const GenerateProjectDescriptionOutputSchema = z.object({
  projectDescription: z
    .string()
    .describe('A compelling and engaging project description generated from the outline.'),
});
export type GenerateProjectDescriptionOutput = z.infer<typeof GenerateProjectDescriptionOutputSchema>;

export async function generateProjectDescription(input: GenerateProjectDescriptionInput): Promise<GenerateProjectDescriptionOutput> {
  return generateProjectDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProjectDescriptionPrompt',
  input: {schema: GenerateProjectDescriptionInputSchema},
  output: {schema: GenerateProjectDescriptionOutputSchema},
  prompt: `You are a professional copywriter specializing in creating engaging project descriptions for online portfolios.

  Based on the project outline provided, generate a compelling and detailed project description that highlights the project's goals, technologies used, and key features. The description should be suitable for inclusion in a professional portfolio.

  Project Outline:
  {{projectOutline}}`,
});

const generateProjectDescriptionFlow = ai.defineFlow(
  {
    name: 'generateProjectDescriptionFlow',
    inputSchema: GenerateProjectDescriptionInputSchema,
    outputSchema: GenerateProjectDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
