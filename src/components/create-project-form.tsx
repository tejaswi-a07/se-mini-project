"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { DialogFooter } from "@/components/ui/dialog";
import { Loader2 } from "lucide-react";
import type { Project } from "@/lib/data";

type CreateProjectFormProps = {
  onProjectCreate: (project: Omit<Project, 'id' | 'team' | 'progress'>) => void;
};

export function CreateProjectForm({ onProjectCreate }: CreateProjectFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const newProject = {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      methodology: formData.get("methodology") as 'Scrum' | 'Kanban' | 'Hybrid',
    };

    // Simulate API call
    setTimeout(() => {
      onProjectCreate(newProject);
      toast({
        title: "Project Created!",
        description: `The project "${newProject.name}" has been successfully created.`,
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="name" className="text-right">
          Name
        </Label>
        <Input id="name" name="name" className="col-span-3" required />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="description" className="text-right">
          Description
        </Label>
        <Textarea
          id="description"
          name="description"
          className="col-span-3"
          rows={4}
          required
        />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="methodology" className="text-right">
          Methodology
        </Label>
        <Select name="methodology" required defaultValue="Scrum">
          <SelectTrigger className="col-span-3">
            <SelectValue placeholder="Select a methodology" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Scrum">Scrum</SelectItem>
            <SelectItem value="Kanban">Kanban</SelectItem>
            <SelectItem value="Hybrid">Hybrid</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <DialogFooter>
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isSubmitting ? "Creating..." : "Create Project"}
        </Button>
      </DialogFooter>
    </form>
  );
}
