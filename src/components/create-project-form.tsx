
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
import { Loader2, Users } from "lucide-react";
import type { Project, User } from "@/lib/data";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";

type CreateProjectFormProps = {
  onProjectCreate: (project: Omit<Project, 'id' | 'progress'>) => void;
  allUsers: User[];
};

export function CreateProjectForm({ onProjectCreate, allUsers }: CreateProjectFormProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedUserIds, setSelectedUserIds] = useState<Set<string>>(new Set());

  const handleCheckboxChange = (userId: string, checked: boolean) => {
    setSelectedUserIds(prev => {
      const newSet = new Set(prev);
      if (checked) {
        newSet.add(userId);
      } else {
        newSet.delete(userId);
      }
      return newSet;
    });
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(event.currentTarget);
    const selectedTeam = allUsers.filter(user => selectedUserIds.has(user.id));
    
    const newProject = {
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      methodology: formData.get("methodology") as 'Scrum' | 'Kanban' | 'Hybrid',
      team: selectedTeam,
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
    <form onSubmit={handleSubmit} className="grid gap-6 py-4">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input id="name" name="name" required />
      </div>
      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          name="description"
          rows={3}
          required
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="methodology">Methodology</Label>
        <Select name="methodology" required defaultValue="Scrum">
          <SelectTrigger>
            <SelectValue placeholder="Select a methodology" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="Scrum">Scrum</SelectItem>
            <SelectItem value="Kanban">Kanban</SelectItem>
            <SelectItem value="Hybrid">Hybrid</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-4">
        <Label className="flex items-center gap-2"><Users className="h-4 w-4" /> Team Members</Label>
        <div className="space-y-3 rounded-md border p-4 max-h-48 overflow-y-auto">
          {allUsers.map(user => (
            <div key={user.id} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                 <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar} data-ai-hint="person portrait" />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="flex flex-col">
                  <span className="font-medium text-sm">{user.name}</span>
                  <span className="text-xs text-muted-foreground">{user.role}</span>
                </div>
              </div>
              <Checkbox 
                id={`user-${user.id}`}
                onCheckedChange={(checked) => handleCheckboxChange(user.id, !!checked)}
              />
            </div>
          ))}
        </div>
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
