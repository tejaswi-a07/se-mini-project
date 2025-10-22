'use server';

/**
 * @fileOverview An AI copilot that analyzes daily standup notes and identifies tasks that haven't progressed in 48 hours.
 *
 * - analyzeStandupNotes - A function that handles the analysis of standup notes and suggests task reprioritization.
 * - AnalyzeStandupNotesInput - The input type for the analyzeStandupNotes function.
 * - AnalyzeStandupNotesOutput - The return type for the analyzeStandupNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeStandupNotesInputSchema = z.object({
  standupNotes: z
    .string()
    .describe('A summary of the daily standup meeting notes.'),
  tasks: z
    .array(z.string())
    .describe('A list of tasks with their current status.'),
});
export type AnalyzeStandupNotesInput = z.infer<typeof AnalyzeStandupNotesInputSchema>;

const AnalyzeStandupNotesOutputSchema = z.object({
  stalledTasks: z
    .array(z.string())
    .describe('A list of tasks that have not progressed in 48 hours.'),
  suggestions: z
    .array(z.string())
    .describe('Suggestions for reprioritizing or reassigning tasks.'),
});
export type AnalyzeStandupNotesOutput = z.infer<typeof AnalyzeStandupNotesOutputSchema>;

export async function analyzeStandupNotes(
  input: AnalyzeStandupNotesInput
): Promise<AnalyzeStandupNotesOutput> {
  return analyzeStandupNotesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeStandupNotesPrompt',
  input: {schema: AnalyzeStandupNotesInputSchema},
  output: {schema: AnalyzeStandupNotesOutputSchema},
  prompt: `You are an AI copilot for an Agile team. Analyze the daily standup notes and identify tasks that haven't progressed in 48 hours.  Provide suggestions for reprioritizing or reassigning tasks.

Standup Notes: {{{standupNotes}}}
Tasks: {{{tasks}}}

Output in JSON format:
{
  "stalledTasks": ["Task 1", "Task 2"],
  "suggestions": ["Suggestion 1", "Suggestion 2"]
}
`,
});

const analyzeStandupNotesFlow = ai.defineFlow(
  {
    name: 'analyzeStandupNotesFlow',
    inputSchema: AnalyzeStandupNotesInputSchema,
    outputSchema: AnalyzeStandupNotesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
