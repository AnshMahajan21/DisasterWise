"use client";

import { useFirebase, useDoc, useMemoFirebase } from "@/firebase";
import { doc } from "firebase/firestore";
import { Logo } from "@/components/layout/Logo";

export default function WelcomeHeader() {
  const { user, firestore, isUserLoading } = useFirebase();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  
  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const getWelcomeMessage = () => {
    if (isUserLoading || isProfileLoading) {
      return "Welcome to Disaster Wise";
    }
    if (userProfile && userProfile.firstName) {
      const userType = userProfile.userType === 'admin' ? 'Teacher' : 'Student';
      return `Welcome, ${userType} ${userProfile.firstName}!`;
    }
    if (user) {
      return `Welcome, ${userProfile?.userType === 'admin' ? 'Teacher' : 'Student'}!`;
    }
    return "Welcome to Disaster Wise";
  }

  return (
    <div className="bg-white dark:bg-card rounded-lg shadow-sm p-8 flex items-center gap-8">
       <div className="hidden sm:block">
            <Logo className="w-20 h-20" />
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
