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
  prompt: `You are an expert AI copilot for an Agile software development team. Your task is to analyze the provided daily standup notes and the current task list to identify tasks that seem to be stalled. A task is considered stalled if there has been no meaningful progress mentioned for it in the last 48 hours (i.e., in today's and yesterday's notes, implicitly).

Based on the identified stalled tasks, provide concrete, actionable suggestions for the team.

Here is the data:
- Standup Notes: {{{standupNotes}}}
- Current Tasks: {{{tasks}}}

Your analysis should perform the following steps:
1.  Carefully read through the standup notes and the list of tasks.
2.  Identify which tasks from the list have no clear progress updates in the notes.
3.  Compile a list of these "stalledTasks".
4.  For the stalled tasks, generate a list of helpful "suggestions". Suggestions could include:
    - Recommending a follow-up conversation with the person assigned to the task.
    - Suggesting breaking the task into smaller sub-tasks if it's too complex.
    - Proposing a pair-programming session if the person is stuck.
    - Asking if there are any hidden blockers that need to be addressed.

Please provide your output in a valid JSON format, adhering to the specified output schema.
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
