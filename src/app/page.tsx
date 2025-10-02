import DashboardClient from '@/components/dashboard/DashboardClient';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import { useFirebase } from '@/firebase';
import { headers } from 'next/headers';
import AlertNotifications from '@/components/dashboard/AlertNotifications';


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
          {heroImage && (
            <div
              className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
              aria-hidden="true"
            >
              <div
                className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#A5D6A7] to-[#64B5F6] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
                style={{
                  clipPath:
                    'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                }}
              />
            </div>
          )}

          <div className="py-12 sm:py-20 lg:pb-40">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-6xl font-headline">
                  Welcome to SafeCamp Bharat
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
                  <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                    <Image
                      src={heroImage.imageUrl}
                      alt={heroImage.description}
                      data-ai-hint={heroImage.imageHint}
                      width={2432}
                      height={1442}
                      className="rounded-md shadow-2xl ring-1 ring-gray-900/10"
                    />
                  </div>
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
