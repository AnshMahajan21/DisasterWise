import DashboardClient from '@/components/dashboard/DashboardClient';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { headers } from 'next/headers';
import AlertNotifications from '@/components/dashboard/AlertNotifications';
import { Card, CardContent } from '@/components/ui/card';


function getDisplayName(email: string | null | undefined): string {
  if (!email) return 'User';
  return email.split('@')[0];
}


export default function Home() {
  const heroImage = PlaceHolderImages.find((img) => img.id === 'hero-home');
  // We are cheating here to get user info on the server.
  // In a real app, you'd have a proper session management or pass this info differently.
  const userEmail = headers().get('x-user-email');
  const userDisplayName = getDisplayName(userEmail);

  return (
    <div className="flex flex-col flex-1">
       <AlertNotifications />
      <main className="flex-1">
        <div className="relative isolate pt-14">
          <div className="py-12 sm:py-20 lg:pb-40">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
                  Welcome to SafeCampus
                </h1>
                <p className="mt-6 text-lg leading-8 text-foreground/80">
                 Har Shiksha Sthal, Surakshit Bharat. Your journey to becoming prepared for any disaster starts here. Learn, practice, and plan for a safer future in India.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                  <a
                    href="/modules"
                    className="rounded-md bg-primary px-3.5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                  >
                    Start Learning
                  </a>
                  <a href="/risk-assessment" className="text-sm font-semibold leading-6 text-foreground">
                    Assess Your Risk <span aria-hidden="true">→</span>
                  </a>
                </div>
              </div>
              {heroImage && (
                 <div className="mt-16 flow-root sm:mt-24">
                   <Card className="shadow-2xl">
                    <CardContent className="p-2 border-black border-4 rounded-xl">
                      <Image
                        src={heroImage.imageUrl}
                        alt={heroImage.description}
                        data-ai-hint={heroImage.imageHint}
                        width={2432}
                        height={1442}
                        className="rounded-lg"
                      />
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="bg-background py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <DashboardClient />
          </div>
        </div>
      </main>
    </div>
  );
}
