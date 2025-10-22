import { projects } from "@/lib/data";
import { notFound } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Users, ClipboardList, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProjectDetailsPage({ params }: { params: { id: string } }) {
  const project = projects.find((p) => p.id === params.id);

  if (!project) {
    notFound();
  }

  return (
    <div className="container mx-auto">
        <div className="mb-6">
            <Button asChild variant="outline" size="sm">
                <Link href="/">
                    <ArrowLeft className="mr-2" />
                    Back to Projects
                </Link>
            </Button>
        </div>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
            <Card>
                <CardHeader>
                    <div className="flex items-start justify-between">
                        <div>
                            <CardTitle className="font-headline text-3xl">{project.name}</CardTitle>
                            <CardDescription className="mt-2">{project.description}</CardDescription>
                        </div>
                        <Badge
                            variant={
                                project.methodology === "Scrum"
                                ? "default"
                                : project.methodology === "Kanban"
                                ? "secondary"
                                : "outline"
                            }
                            className="text-sm"
                            >
                            <Zap className="mr-2" />
                            {project.methodology}
                        </Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div>
                            <h3 className="text-sm font-medium text-muted-foreground mb-2">Progress</h3>
                            <div className="flex items-center gap-4">
                                <Progress value={project.progress} className="h-3" />
                                <span className="font-semibold text-lg">{project.progress}%</span>
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center"><ClipboardList className="mr-3 text-primary"/> Project Tasks</CardTitle>
                    <CardDescription>A summary of tasks in different states.</CardDescription>
                </CardHeader>
                <CardContent>
                     <p className="text-sm text-muted-foreground">Task management view coming soon...</p>
                </CardContent>
            </Card>
        </div>
        <div className="md:col-span-1">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline flex items-center"><Users className="mr-3 text-primary"/>Team Members</CardTitle>
                </CardHeader>
                <CardContent>
                <ul className="space-y-4">
                    {project.team.map((member) => (
                    <li key={member.id} className="flex items-center gap-4">
                        <Avatar>
                            <AvatarImage src={member.avatar} data-ai-hint="person portrait"/>
                            <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                        <p className="font-semibold">{member.name}</p>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                        </div>
                    </li>
                    ))}
                </ul>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
