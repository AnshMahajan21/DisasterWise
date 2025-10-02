import { modules } from '@/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from '@/components/ui/card';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: "Learning Modules | Disaster wise"
}

export default function ModulesPage() {
  return (
    <div className="min-h-screen bg-blue-100 dark:bg-blue-900/10">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl font-headline">
            Learning Modules
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-foreground/80">
            Knowledge is the first step towards safety. Explore our modules to learn how to prepare for and respond to various disasters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((module) => {
            const moduleImage = PlaceHolderImages.find((img) => img.id === module.image);
            return (
              <Link href={`/modules/${module.slug}`} key={module.slug} className="group">
                <Card className="h-full flex flex-col transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1.5 overflow-hidden">
                  {moduleImage && (
                    <div className="relative h-48 w-full">
                      <Image
                        src={moduleImage.imageUrl}
                        alt={moduleImage.description}
                        data-ai-hint={moduleImage.imageHint}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-xl font-headline">{module.title}</CardTitle>
                    <CardDescription className="pt-2">{module.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex-grow" />
                  <CardFooter>
                      <span className="text-sm font-semibold text-primary flex items-center">
                        Learn More <ArrowRight className="ml-1 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </span>
                  </CardFooter>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
