"use client";

import { useProgress } from '@/hooks/use-progress';
import { modules } from '@/lib/data';
import { CheckCircle2, Circle } from 'lucide-react';
import Link from 'next/link';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function DashboardClient() {
  const { completedModules } = useProgress();

  const getModuleCardStyles = (slug: string) => {
    switch (slug) {
      case 'earthquakes':
        return 'bg-blue-100/60 dark:bg-blue-900/30 border-blue-200 dark:border-blue-800 hover:shadow-blue-500/20';
      case 'floods':
        return 'bg-teal-100/60 dark:bg-teal-900/30 border-teal-200 dark:border-teal-800 hover:shadow-teal-500/20';
      case 'heatwaves':
        return 'bg-orange-100/60 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800 hover:shadow-orange-500/20';
      default:
        return 'bg-card/80 backdrop-blur-sm';
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl font-headline mb-8 text-center">
        Emergency Quick Tips with learning
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => {
          const isCompleted = completedModules.includes(module.slug);
          return (
            <Link href={`/modules/${module.slug}`} key={module.slug} className="group">
              <Card 
                className={cn(
                  "h-full transition-all duration-300 group-hover:shadow-xl group-hover:-translate-y-1 border-2",
                  getModuleCardStyles(module.slug)
                )}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-xl font-headline">{module.title}</CardTitle>
                    {isCompleted ? (
                      <CheckCircle2 className="h-6 w-6 text-green-500 flex-shrink-0" />
                    ) : (
                      <Circle className="h-6 w-6 text-muted-foreground flex-shrink-0" />
                    )}
                  </div>
                  <CardDescription className="pt-2">{module.description}</CardDescription>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
