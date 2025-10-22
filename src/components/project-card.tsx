
"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { MoreVertical, Trash2 } from "lucide-react";
import type { Project } from "@/lib/data";
import Link from "next/link";
import { useToast } from "@/hooks/use-toast";

type ProjectCardProps = {
  project: Project;
  onProjectDelete: (projectId: string) => void;
};

export function ProjectCard({ project, onProjectDelete }: ProjectCardProps) {
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const { toast } = useToast();

  const handleDelete = () => {
    onProjectDelete(project.id);
    toast({
      title: "Project Deleted",
      description: `The project "${project.name}" has been deleted.`,
    });
    setIsDeleteDialogOpen(false);
  }

  return (
    <>
      <Card className="flex flex-col">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="font-headline mb-1">{project.name}</CardTitle>
              <Badge
                variant={
                  project.methodology === "Scrum"
                    ? "default"
                    : project.methodology === "Kanban"
                    ? "secondary"
                    : "outline"
                }
              >
                {project.methodology}
              </Badge>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link href={`/project/${project.id}`}>View Project</Link>
                </DropdownMenuItem>
                <DropdownMenuItem disabled>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  className="text-destructive focus:bg-destructive/10 focus:text-destructive"
                  onClick={() => setIsDeleteDialogOpen(true)}
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription>{project.description}</CardDescription>
        </CardContent>
        <CardFooter className="flex-col items-start gap-4">
          <div>
            <p className="text-xs text-muted-foreground mb-2">Team Members</p>
            <div className="flex -space-x-2">
              {project.team.map((member, index) => (
                <Avatar key={index} className="border-2 border-card">
                  <AvatarImage src={member.avatar} data-ai-hint="person portrait"/>
                  <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                </Avatar>
              ))}
            </div>
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <p className="text-xs text-muted-foreground">Progress</p>
              <p className="text-xs font-semibold">{project.progress}%</p>
            </div>
            <Progress value={project.progress} aria-label={`${project.progress}% complete`} />
          </div>
        </CardFooter>
      </Card>
      
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              project "{project.name}" and remove its data.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
