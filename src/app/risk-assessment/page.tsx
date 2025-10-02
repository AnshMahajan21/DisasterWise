import RiskAssessmentForm from "./RiskAssessmentForm";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Card, CardContent } from "@/components/ui/card";

export const metadata = {
  title: "Personalized Risk Assessment | Disaster wise",
  description: "Get a disaster risk assessment tailored to your location in India."
};

export default function RiskAssessmentPage() {
  const pageImage = PlaceHolderImages.find((img) => img.id === "risk-assessment");

  return (
    <div className="min-h-full bg-red-50 dark:bg-red-900/10">
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <h1 className="text-4xl font-bold font-headline">
              Personalized <span className="text-destructive">Risk Assessment</span> for India
            </h1>
            <p className="text-lg text-foreground/80">
              Understanding the specific risks in your area is the first step to effective preparation. Use our AI tool to get a tailored risk assessment based on your location in India.
            </p>
            <p className="text-muted-foreground">
              This tool analyzes geographical and historical data to identify potential natural disasters like floods, cyclones, earthquakes, heatwaves, and more that may affect you.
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
          <RiskAssessmentForm />
        </div>
      </div>
    </div>
  );
}
