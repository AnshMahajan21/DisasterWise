'use client';

import { useProgress } from '@/hooks/use-progress';
import { modules } from '@/lib/data';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import {
  Waves,
  Activity,
  Calendar,
  FileText,
  Wind,
  Mountain,
  CheckCircle,
} from 'lucide-react';
import WelcomeHeader from './WelcomeHeader';
import QuickStats from './QuickStats';
import DrillsAndEventsCard from './DrillsAndEventsCard';
import ResourcesCard from './ResourcesCard';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

function EarthquakeIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 8.5h4L8 12l4-8 4 11.5h4" />
      <path d="M11.5 6.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" />
    </svg>
  );
}

function HeatwaveIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 4V2" />
      <path d="m16.2 6.8 1.4-1.4" />
      <path d="M20 12h2" />
      <path d="m16.2 17.2 1.4 1.4" />
      <path d="M12 20v2" />
      <path d="m7.8 17.2-1.4 1.4" />
      <path d="M4 12H2" />
      <path d="m7.8 6.8-1.4-1.4" />
      <path d="M12 18a6 6 0 0 0 6-6c0-2-1-4-3-5" />
    </svg>
  );
}

const moduleIcons: { [key: string]: React.ElementType } = {
  earthquakes: EarthquakeIcon,
  floods: Waves,
  heatwaves: HeatwaveIcon,
  cyclones: Wind,
  landslides: Mountain,
};

export default function DashboardClient() {
  const { completedModules, isLoaded } = useProgress();

  const getStatus = (slug: string) => {
    if (completedModules.includes(slug)) {
      return { text: 'Completed', progress: 100, color: 'text-green-600' };
    }
    // Simplified logic: If not completed, it's 'Not Started'.
    // A more complex app might track 'In Progress' state.
    return { text: 'Not Started', progress: 0, color: 'text-gray-500' };
  };

  return (
    <div className="space-y-8">
      <WelcomeHeader />

      <div className="space-y-4">
        <h2 className="text-2xl font-bold font-headline tracking-tight">
          Emergency Quick Tips and{' '}
          <span className="text-destructive">Learning</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {modules.map((module) => {
            const Icon = moduleIcons[module.slug] || Activity;
            const status = getStatus(module.slug);
            const isCompleted = status.progress === 100;
            return (
              <Card
                key={module.slug}
                className={cn(
                  'hover:shadow-lg transition-shadow relative',
                  module.slug === 'earthquakes' &&
                    'bg-blue-100 dark:bg-blue-900/50 border-blue-400 dark:border-blue-700',
                  module.slug === 'floods' &&
                    'bg-green-100 dark:bg-green-900/50 border-green-400 dark:border-green-700',
                  module.slug === 'heatwaves' &&
                    'bg-peach-100 dark:bg-peach-900/50 border-peach-400 dark:border-peach-700',
                  module.slug === 'cyclones' &&
                    'bg-sky-100 dark:bg-sky-900/50 border-sky-400 dark:border-sky-700',
                  module.slug === 'landslides' &&
                    'bg-yellow-100 dark:bg-yellow-900/50 border-yellow-400 dark:border-yellow-700'
                )}
              >
                {isCompleted && (
                  <Badge className="absolute -top-2 -right-2 bg-green-600 text-white border-2 border-background">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Completed
                  </Badge>
                )}
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-3">
                    <div
                      className={cn(
                        'p-2 rounded-lg',
                        module.slug === 'earthquakes' &&
                          'bg-blue-200 dark:bg-blue-800/50',
                        module.slug === 'floods' &&
                          'bg-green-200 dark:bg-green-800/50',
                        module.slug === 'heatwaves' &&
                          'bg-peach-200 dark:bg-peach-800/50',
                        module.slug === 'cyclones' &&
                          'bg-sky-200 dark:bg-sky-800/50',
                        module.slug === 'landslides' &&
                          'bg-yellow-200 dark:bg-yellow-800/50'
                      )}
                    >
                      <Icon
                        className={cn(
                          'h-6 w-6',
                          module.slug === 'earthquakes' &&
                            'text-blue-600 dark:text-blue-300',
                          module.slug === 'floods' &&
                            'text-green-600 dark:text-green-400',
                          module.slug === 'heatwaves' &&
                            'text-peach-600 dark:text-peach-400',
                          module.slug === 'cyclones' &&
                            'text-sky-600 dark:text-sky-400',
                          module.slug === 'landslides' &&
                            'text-yellow-600 dark:text-yellow-400'
                        )}
                      />
                    </div>
                    <CardTitle className="text-lg font-semibold">
                      {module.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <Progress value={status.progress} className="h-2 mb-2" />
                  <p className={`text-sm font-medium ${status.color}`}>
                    {status.text}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <DrillsAndEventsCard />
          <ResourcesCard />
        </div>
        <div className="lg:col-span-1">
          <QuickStats
            completedCount={completedModules.length}
            totalCount={modules.length}
          />
        </div>
      </div>
    </div>
  );
}
