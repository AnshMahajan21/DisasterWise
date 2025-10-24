
"use client";

import { useState, useEffect } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Loader2, Route, ShieldAlert, Package, MapIcon, ExternalLink, RefreshCw, Phone } from "lucide-react";
import { generateEmergencyPlan, type EmergencyPlanOutput } from "@/ai/flows/emergency-plan-generator";

const formSchema = z.object({
  location: z.string().min(2, "Location in India is required."),
  pincode: z.string().regex(/^\d{6}$/, "Please enter a valid 6-digit Indian pincode."),
  identifiedRisks: z.string().min(5, "Please describe the potential risks."),
});

const riskSuggestions = [
  "Floods during monsoon",
  "Earthquake tremors",
  "Cyclone and high winds",
  "Extreme heatwave",
  "Urban flooding from heavy rain",
  "Landslide risk in hilly area"
];

const getRandomRisk = () => riskSuggestions[Math.floor(Math.random() * riskSuggestions.length)];

// Helper function to parse markdown bold and convert to underlined text
const UnderlinedText = ({ text }: { text: string }) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return <u key={index} className="decoration-destructive decoration-2">{part.slice(2, -2)}</u>;
        }
        return part;
      })}
    </>
  );
};


export default function EmergencyPlanForm() {
  const [plan, setPlan] = useState<EmergencyPlanOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [mapSrc, setMapSrc] = useState<string | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: "",
      pincode: "",
      identifiedRisks: "",
    },
  });

  // Set initial random risk suggestion on component mount
  useEffect(() => {
    form.setValue("identifiedRisks", getRandomRisk());
  }, [form]);


  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setPlan(null);
    setMapSrc(null);
    try {
      const result = await generateEmergencyPlan({ 
        location: `${values.location}, India`, 
        pincode: values.pincode,
        identifiedRisks: values.identifiedRisks 
      });
      setPlan(result);
      const query = `${result.mapQuery}, ${values.location}, India`;
      setMapSrc(`https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`);

    } catch (error) {
      console.error("Failed to generate emergency plan:", error);
      // Optionally, show an error toast to the user
    }
    setIsLoading(false);
  }

  const handleOpenDirections = () => {
    if (!plan) return;
    const location = form.getValues('location');
    const query = `${plan.mapQuery} from ${location}, India`;
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    window.open(url, '_blank');
  };

  const handleSuggestRisk = () => {
    form.setValue("identifiedRisks", getRandomRisk());
  }

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle>Create Your Emergency Plan</CardTitle>
          <CardDescription>
            Enter your location in India and potential risks to generate a personalized plan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="location"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Location (e.g., City, State)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Mumbai, Maharashtra" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="pincode"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pincode</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., 400001" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="identifiedRisks"
                render={({ field }) => (
                  <FormItem>
                    <div className="flex justify-between items-center">
                      <FormLabel>Identified Risks</FormLabel>
                      <Button type="button" variant="ghost" size="sm" onClick={handleSuggestRisk}>
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Suggest a risk
                      </Button>
                    </div>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Earthquakes, high winds, power outages"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Generate Plan
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex justify-center items-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="ml-2">Generating your plan...</p>
        </div>
      )}

      {plan && (
        <Card>
          <CardHeader>
            <CardTitle>Your Personalized Emergency Plan</CardTitle>
            <CardDescription>
              Here are suggestions based on your input. Review and customize this plan with your family.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible defaultValue="item-1" className="mb-6">
              <AccordionItem value="item-1">
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <Route className="h-5 w-5 text-primary" />
                    Evacuation Routes
                  </div>
                </AccordionTrigger>
                <AccordionContent className="prose prose-sm dark:prose-invert max-w-none">
                  <ul className="list-disc pl-5 space-y-2">
                    {plan.evacuationRoutes.map((step, index) => (
                      <li key={index}>
                        <UnderlinedText text={step} />
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <Package className="h-5 w-5 text-primary" />
                    Emergency Kit Suggestions
                  </div>
                </AccordionTrigger>
                <AccordionContent className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                  <p>{plan.emergencyKitSuggestions}</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-primary" />
                    Emergency Contacts
                  </div>
                </AccordionTrigger>
                <AccordionContent className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                  <p>{plan.emergencyContacts}</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger>
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="h-5 w-5 text-primary" />
                    Additional Safety Tips
                  </div>
                </AccordionTrigger>
                <AccordionContent className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">
                  <p>{plan.additionalSafetyTips}</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            
            {mapSrc && (
              <div className="space-y-4">
                  <h3 className="text-lg font-semibold flex items-center gap-2">
                      <MapIcon className="h-5 w-5 text-primary" />
                      Evacuation Map
                  </h3>
                  <p className="text-sm text-muted-foreground">This is a map of the area. Always follow routes recommended by local authorities during an actual emergency.</p>
                  <div className="aspect-video w-full relative rounded-lg overflow-hidden border">
                      <iframe
                          src={mapSrc}
                          width="100%"
                          height="100%"
                          style={{ border: 0 }}
                          allowFullScreen={true}
                          loading="lazy"
                          referrerPolicy="no-referrer-when-downgrade"
                          title="Evacuation Map"
                      ></iframe>
                  </div>
                  <Button onClick={handleOpenDirections}>
                      <ExternalLink className="mr-2 h-4 w-4" />
                      View Directions on Map
                  </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

    