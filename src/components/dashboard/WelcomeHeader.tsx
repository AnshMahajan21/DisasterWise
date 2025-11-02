
"use client";

import { useFirebase, useUser } from "@/firebase";
import { Logo } from "@/components/layout/Logo";
import { useDoc, useMemoFirebase } from "@/firebase";
import { doc } from 'firebase/firestore';

export default function WelcomeHeader() {
  const { user, isUserLoading } = useUser();
  const { firestore } = useFirebase();

  const userProfileRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);

  const { data: userProfile } = useDoc<{ firstName: string }>(userProfileRef);

  const getWelcomeMessage = () => {
    if (isUserLoading) {
      return "Welcome to Disaster Wise";
    }
    if (user && userProfile) {
      return `Welcome back, ${userProfile.firstName}!`;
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
