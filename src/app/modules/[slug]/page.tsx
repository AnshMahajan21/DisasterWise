import { modules } from "@/lib/data";
import { notFound } from "next/navigation";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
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
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ListChecks } from "lucide-react";

type Props = {
  params: { slug: string };
};

export async function generateStaticParams() {
  return modules.map((module) => ({
    slug: module.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const module = modules.find((m) => m.slug === params.slug);

  if (!module) {
    return {
      title: "Module Not Found",
    };
  }

  return {
    title: `${module.title} | Disaster wise`,
    description: module.description,
  };
}

export default function ModulePage({ params }: Props) {
  const module = modules.find((m) => m.slug === params.slug);

  if (!module) {
    notFound();
  }

  const moduleImage = PlaceHolderImages.find((img) => img.id === module.image);

  const getSlugName = (slug: string) => {
    if (slug.endsWith('s')) {
      return slug.slice(0, -1);
    }
    return slug;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <Card className="overflow-hidden">
          {moduleImage && !module.videoUrl && (
            <div className="relative h-64 w-full">
              <Image
                src={moduleImage.imageUrl}
                alt={moduleImage.description}
                data-ai-hint={moduleImage.imageHint}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-black/30" />
            </div>
          )}
          {module.videoUrl && (
            <div className="aspect-video w-full">
              <iframe
                className="w-full h-full"
                src={module.videoUrl}
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          )}
          <CardHeader className="relative">
            <Badge className="absolute -top-4 left-6">{module.slug.toUpperCase()}</Badge>
            <CardTitle className="text-3xl font-bold font-headline mt-4">{module.title}</CardTitle>
            <CardDescription className="text-lg">{module.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" defaultValue={["before", "during", "after"]} className="w-full">
              <AccordionItem value="before">
                <AccordionTrigger className="text-xl font-semibold font-headline">Before a {getSlugName(module.slug)}</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc space-y-2 pl-6">
                    {module.content.before.map((item, index) => (
                      <li key={index} className="text-base">{item}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="during">
                <AccordionTrigger className="text-xl font-semibold font-headline">During a {getSlugName(module.slug)}</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc space-y-2 pl-6">
                    {module.content.during.map((item, index) => (
                      <li key={index} className="text-base">{item}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="after">
                <AccordionTrigger className="text-xl font-semibold font-headline">After a {getSlugName(module.slug)}</AccordionTrigger>
                <AccordionContent>
                  <ul className="list-disc space-y-2 pl-6">
                    {module.content.after.map((item, index) => (
                      <li key={index} className="text-base">{item}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
            
            <div className="mt-8 text-center">
              <Button asChild size="lg">
                <a href={`/quiz/${module.slug}`}>
                  <ListChecks className="mr-2 h-5 w-5" />
                  Test Your Knowledge
                </a>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
