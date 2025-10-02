import EmergencyPlanForm from "./EmergencyPlanForm";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "Emergency Plan Generator | Disaster wise",
};

export default function EmergencyPlanPage() {
  const pageImage = PlaceHolderImages.find((img) => img.id === "emergency-plan");

  return (
    <div className="bg-blue-50 dark:bg-blue-900/10 min-h-full">
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold font-headline">
              Emergency Plan <span className="text-destructive">Generator</span>
            </h1>
            <p className="text-lg text-foreground/80">
              A personalized emergency plan is crucial for your safety. This AI-powered tool will guide you through creating a plan tailored to your specific needs and location.
            </p>
            <p className="text-muted-foreground">
              By considering your household, location, and potential local hazards, you can create a comprehensive roadmap for what to do when a disaster strikes.
            </p>
          </div>
          {pageImage && (
            <Card>
              <CardContent className="p-2">
                <Image
                  src={pageImage.imageUrl}
                  alt={pageImage.description}
                  data-ai-hint={pageImage.imageHint}
                  width={600}
                  height={400}
                  className="rounded-lg object-cover w-full h-full"
                />
              </CardContent>
            </Card>
          )}
        </div>

        <div className="mt-12">
          <EmergencyPlanForm />
        </div>
      </div>
    </div>
  );
}
