
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
  import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
  import { users } from "@/lib/data";
  import { Button } from "@/components/ui/button";
  
  export default function ProfilePage() {
    const user = users[0]; // mock user
  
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
            <Button disabled>Edit Profile</Button>
          </CardContent>
        </Card>
      </div>
    );
  }
  