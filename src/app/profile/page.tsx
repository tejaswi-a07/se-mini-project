
'use client';

import { useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { users as initialUsers, type User } from "@/lib/data";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
  } from "@/components/ui/dialog";
import { EditProfileForm } from "@/components/edit-profile-form";


export default function ProfilePage() {
    const [user, setUser] = useState<User>(initialUsers[0]);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleProfileUpdate = (updatedUser: Omit<User, 'id' | 'avatar'>) => {
        setUser(prevUser => ({...prevUser, ...updatedUser}));
        setIsDialogOpen(false);
    }

    return (
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-headline">Profile</h1>
          <p className="text-muted-foreground mt-1">
            View and manage your profile information.
          </p>
        </div>
  
        <Card className="max-w-2xl">
          <CardHeader>
            <div className="flex items-center gap-6">
                <Avatar className="h-20 w-20">
                    <AvatarImage src={user.avatar} alt={user.name} data-ai-hint="person portrait" />
                    <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <CardTitle className="font-headline text-3xl">{user.name}</CardTitle>
                    <CardDescription className="mt-1">{user.email}</CardDescription>
                </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <h3 className="font-semibold mb-2">Role</h3>
              <p className="text-muted-foreground">{user.role}</p>
            </div>
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button>Edit Profile</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle className="font-headline">Edit Profile</DialogTitle>
                  <DialogDescription>
                    Update your personal information below.
                  </DialogDescription>
                </DialogHeader>
                <EditProfileForm user={user} onProfileUpdate={handleProfileUpdate} />
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>
      </div>
    );
  }
  
