'use server';

/**
 * @fileOverview This file defines a Genkit flow to suggest relevant keywords for a project based on its details.
 *
 * - suggestKeywordsForProject - A function that takes project details and returns a list of suggested keywords.
 * - SuggestKeywordsForProjectInput - The input type for the suggestKeywordsForProject function.
 * - SuggestKeywordsForProjectOutput - The return type for the suggestKeywordsForProject function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestKeywordsForProjectInputSchema = z.object({
  projectTitle: z.string().describe('The title of the project.'),
  projectDescription: z.string().describe('A detailed description of the project.'),
  projectCategory: z.string().describe('The category or type of the project.'),
  skillsUsed: z.array(z.string()).describe('A list of skills used in the project.'),
});
export type SuggestKeywordsForProjectInput = z.infer<typeof SuggestKeywordsForProjectInputSchema>;

const SuggestKeywordsForProjectOutputSchema = z.object({
  keywords: z.array(z.string()).describe('A list of suggested keywords for the project.'),
});
export type SuggestKeywordsForProjectOutput = z.infer<typeof SuggestKeywordsForProjectOutputSchema>;

export async function suggestKeywordsForProject(input: SuggestKeywordsForProjectInput): Promise<SuggestKeywordsForProjectOutput> {
  return suggestKeywordsForProjectFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestKeywordsForProjectPrompt',
  input: {schema: SuggestKeywordsForProjectInputSchema},
  output: {schema: SuggestKeywordsForProjectOutputSchema},
  prompt: `You are an SEO expert specializing in keyword generation for online portfolios. Based on the following project details, suggest a list of relevant keywords to improve the project's SEO and discoverability.\n\nProject Title: {{{projectTitle}}}\nProject Description: {{{projectDescription}}}\nProject Category: {{{projectCategory}}}\nSkills Used: {{#each skillsUsed}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}\n\nKeywords:`, // Ensure the Handlebars syntax is correctly formatted
});

const suggestKeywordsForProjectFlow = ai.defineFlow(
  {
    name: 'suggestKeywordsForProjectFlow',
    inputSchema: SuggestKeywordsForProjectInputSchema,
    outputSchema: SuggestKeywordsForProjectOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
