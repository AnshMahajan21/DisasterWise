"use client";

import { useFirebase } from "@/firebase";
import { Logo } from "@/components/layout/Logo";

export default function WelcomeHeader() {
  const { isUserLoading } = useFirebase();

  const getWelcomeMessage = () => {
    if (isUserLoading) {
      return "Welcome to Disaster Wise";
    }
    return "Welcome to Disaster Wise";
  }

  return (
    <div className="bg-white dark:bg-card rounded-lg shadow-sm p-8 flex items-center gap-8">
       <div className="hidden sm:block">
            <Logo className="w-40 h-40" />
        </div>
      <div>
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground font-headline">
          {getWelcomeMessage()}
        </h1>
        <p className="mt-2 text-lg text-foreground/70">
          Stay informed, stay safe. Your journey to becoming prepared for any disaster starts here. Learn, practice, and plan for a safer future.
        </p>
      </div>
    </div>
  );
}
