
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
  
export default function HelpPage() {
    return (
        <div className="container mx-auto">
        <div className="mb-8">
            <h1 className="text-3xl font-bold font-headline">Help & Support</h1>
            <p className="text-muted-foreground mt-1">
            Find answers to frequently asked questions.
            </p>
        </div>

        <Card className="max-w-4xl">
            <CardHeader>
                <CardTitle className="font-headline">Frequently Asked Questions</CardTitle>
                <CardDescription>
                    Here are some common questions about using AgileFlow.
                </CardDescription>
            </CardHeader>
            <CardContent>
            <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="item-1">
                <AccordionTrigger>How do I create a new project?</AccordionTrigger>
                <AccordionContent>
                    To create a new project, navigate to the Dashboard and click the "Create Project" button. A dialog will appear where you can enter the project details.
                </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-2">
                <AccordionTrigger>What does the Agile Copilot do?</AccordionTrigger>
                <AccordionContent>
                    The Agile Copilot analyzes your daily standup notes to identify tasks that are stalled (haven't shown progress) and provides suggestions to help your team get unblocked.
                </AccordionContent>
                </AccordionItem>
                <AccordionItem value="item-3">
                <AccordionTrigger>How can I view project reports?</AccordionTrigger>
                <AccordionContent>
                    You can view project reports by clicking on the "Reports" link in the sidebar. This page provides visualizations of task distribution and team velocity.
                </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="item-4">
                <AccordionTrigger>How do I change the theme?</AccordionTrigger>
                <AccordionContent>
                    You can switch between light and dark mode by going to the "Settings" page and using the theme toggle button.
                </AccordionContent>
                </AccordionItem>
            </Accordion>
            </CardContent>
        </Card>
        </div>
    );
}
