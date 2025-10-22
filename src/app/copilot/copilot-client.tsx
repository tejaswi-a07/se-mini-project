
'use client';

import { useActionState, useOptimistic } from 'react';
import { useFormStatus } from 'react-dom';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { runStandupAnalysis, type AnalysisResult } from '@/app/actions';
import { AlertCircle, Lightbulb, Loader2, ListTodo, Bot } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const initialState: AnalysisResult = {
    success: true,
    data: { stalledTasks: [], suggestions: [] },
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
          <Bot className="mr-2 h-4 w-4" />
          Analyze Notes
        </>
      )}
    </Button>
  );
}

export default function CopilotClient() {
  const [state, formAction] = useActionState(runStandupAnalysis, initialState);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className='font-headline'>Input Data</CardTitle>
          <CardDescription>
            Provide daily standup notes and the list of current tasks.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="standupNotes">Standup Notes</Label>
              <Textarea
                id="standupNotes"
                name="standupNotes"
                placeholder="Paste your team's standup summary here..."
                rows={8}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="tasks">Current Tasks (one per line)</Label>
              <Textarea
                id="tasks"
                name="tasks"
                placeholder="Task 1 - In Progress\nTask 2 - Blocked\nTask 3 - To Do"
                rows={8}
                required
              />
            </div>
            <SubmitButton />
          </form>
        </CardContent>
      </Card>

      <div className="space-y-8">
        {!state.success && (
            <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Analysis Error</AlertTitle>
                <AlertDescription>{state.error}</AlertDescription>
            </Alert>
        )}
        
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <ListTodo className="text-primary" /> Stalled Tasks
            </CardTitle>
            <CardDescription>
              Tasks that have not shown progress in the last 48 hours.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {state.success && state.data.stalledTasks.length > 0 ? (
              <ul className="space-y-2 list-disc pl-5 text-sm">
                {state.data.stalledTasks.map((task, index) => (
                  <li key={index}>{task}</li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                No stalled tasks identified.
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <Lightbulb className="text-accent" /> Suggestions
            </CardTitle>
            <CardDescription>
              AI-powered recommendations for reprioritization or reassignment.
            </CardDescription>
          </CardHeader>
          <CardContent>
            {state.success && state.data.suggestions.length > 0 ? (
              <ul className="space-y-3 text-sm">
                {state.data.suggestions.map((suggestion, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className='mt-1'>
                      <Lightbulb className="h-4 w-4 text-accent" />
                    </div>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-sm text-muted-foreground">
                No suggestions available at this time.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
