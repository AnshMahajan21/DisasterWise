"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2, ShieldAlert } from "lucide-react";
import { personalizedRiskAssessment, type PersonalizedRiskAssessmentOutput } from "@/ai/flows/personalized-risk-assessment";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

const formSchema = z.object({
  location: z.string().min(2, "Location in India is required."),
});

export default function RiskAssessmentForm() {
  const [assessment, setAssessment] = useState<PersonalizedRiskAssessmentOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAssessment(null);
    try {
      const result = await personalizedRiskAssessment({ location: `${values.location}, India` });
      setAssessment(result);
    } catch (error) {
      console.error("Failed to get risk assessment:", error);
      // Here you could add a toast notification to inform the user of the error
    }
    setIsLoading(false);
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Get Your Personalized Risk Assessment</CardTitle>
          <CardDescription>
            Enter your location in India (e.g., city, state) to identify potential disaster risks in your area.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Location in India</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Chennai, Tamil Nadu" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Assess Risks
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex justify-center items-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
           <p className="ml-2">Assessing risks for your area...</p>
        </div>
      )}

      {assessment && (
        <Alert>
          <ShieldAlert className="h-4 w-4" />
          <AlertTitle className="font-headline">Potential Risks Identified</AlertTitle>
          <AlertDescription className="mt-2">
            {assessment.risks}
          </AlertDescription>
        </Alert>
      )}
    </div>
  );
}
