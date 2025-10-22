'use server';

import { z } from 'zod';
import { analyzeStandupNotes, type AnalyzeStandupNotesOutput } from '@/ai/flows/standup-analysis-and-task-management';

const FormSchema = z.object({
  standupNotes: z.string().min(1, 'Standup notes are required.'),
  tasks: z.string().min(1, 'Tasks are required.'),
});

export type AnalysisResult = {
  success: true;
  data: AnalyzeStandupNotesOutput;
} | {
  success: false;
  error: string;
}

export async function runStandupAnalysis(
  prevState: any,
  formData: FormData
): Promise<AnalysisResult> {
  const validatedFields = FormSchema.safeParse({
    standupNotes: formData.get('standupNotes'),
    tasks: formData.get('tasks'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      error: 'Invalid input. Please provide both standup notes and tasks.',
    };
  }
  
  const { standupNotes, tasks } = validatedFields.data;

  try {
    const taskList = tasks.split('\n').filter(task => task.trim() !== '');
    if (taskList.length === 0) {
      return {
        success: false,
        error: 'Please provide at least one task.'
      }
    }

    const result = await analyzeStandupNotes({
      standupNotes,
      tasks: taskList,
    });
    
    return { success: true, data: result };
  } catch (e) {
    console.error(e);
    return {
      success: false,
      error: 'An unexpected error occurred while analyzing the notes.',
    };
  }
}
