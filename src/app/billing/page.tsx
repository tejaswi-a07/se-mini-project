
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
  } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign } from "lucide-react";
  
  export default function BillingPage() {
    return (
      <div className="container mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold font-headline">Billing</h1>
          <p className="text-muted-foreground mt-1">
            Manage your subscription and payment details.
          </p>
        </div>
  
        <Card className="max-w-2xl">
          <CardHeader>
            <CardTitle className="font-headline">Current Plan</CardTitle>
            <CardDescription>
              You are currently on the Free Tier.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
             <div className="p-6 rounded-lg bg-secondary/50 flex items-center justify-between">
                <div className="space-y-1">
                    <h3 className="text-xl font-semibold">Pro Plan</h3>
                    <p className="text-muted-foreground">Unlock all features for your team.</p>
                </div>
                <div className="text-right">
                    <p className="text-3xl font-bold">$20</p>
                    <p className="text-xs text-muted-foreground">per user / month</p>
                </div>
             </div>
             <Button disabled className="w-full">
                <DollarSign className="mr-2" />
                Upgrade to Pro
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }
  