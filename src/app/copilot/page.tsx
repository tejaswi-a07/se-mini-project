import CopilotClient from "./copilot-client";

export default function CopilotPage() {
  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Agile Copilot</h1>
        <p className="text-muted-foreground mt-1">
          Analyze standup notes to identify stalled tasks and get suggestions.
        </p>
      </div>
      <CopilotClient />
    </div>
  );
}
