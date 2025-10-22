import { ReportCharts } from "./report-charts";

export default function ReportsPage() {
  return (
    <div className="container mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold font-headline">Project Reports</h1>
        <p className="text-muted-foreground mt-1">
          Visualize your team's progress and project metrics.
        </p>
      </div>
      <ReportCharts />
    </div>
  );
}
