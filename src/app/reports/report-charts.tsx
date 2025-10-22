
"use client"

import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { taskStatusData, teamVelocityData } from "@/lib/data";

export function ReportCharts() {
  return (
    <div className="grid gap-8 md:grid-cols-1 lg:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Task Status Distribution</CardTitle>
          <CardDescription>
            A breakdown of tasks by their current status.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{
            tasks: {
              label: "Tasks",
              color: "hsl(var(--primary))",
            },
          }} className="h-[300px] w-full">
            <BarChart accessibilityLayer data={taskStatusData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="status"
                tickLine={false}
                tickMargin={10}
                axisLine={false}
              />
              <YAxis />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Bar dataKey="tasks" fill="var(--color-tasks)" radius={8} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Team Velocity</CardTitle>
          <CardDescription>
            Story points completed by the team over the last few sprints.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ChartContainer config={{
            velocity: {
              label: "Story Points",
              color: "hsl(var(--accent))",
            },
          }} className="h-[300px] w-full">
            <LineChart accessibilityLayer data={teamVelocityData}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="sprint"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <YAxis />
              <ChartTooltip
                cursor={false}
                content={<ChartTooltipContent hideLabel />}
              />
              <Line
                dataKey="velocity"
                type="monotone"
                stroke="var(--color-velocity)"
                strokeWidth={2}
                dot={true}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
