
'use client';

import { useUser, useDoc, useFirebase, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, User as UserIcon, LogOut, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

type UserProfile = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  userType: 'student' | 'admin';
};

export default function ProfilePage() {
  const { user, isUserLoading, auth } = useUser();
  const { firestore } = useFirebase();
  const router = useRouter();

  const userProfileRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);

  const { data: profile, isLoading: isProfileLoading } = useDoc<UserProfile>(userProfileRef);

  const handleLogout = async () => {
    if (auth) {
      await auth.signOut();
      router.push('/');
    }
  };
  
  if (isUserLoading || (user && isProfileLoading)) {
      return (
          <div className="flex justify-center items-center h-screen">
              <Loader2 className="h-16 w-16 animate-spin text-primary" />
          </div>
      )
  }

  if (!user) {
    return (
       <div className="container mx-auto px-4 py-8 text-center">
            <Card className="max-w-md mx-auto">
                <CardHeader>
                    <CardTitle>Not Logged In</CardTitle>
                    <CardDescription>You need to be logged in to view your profile.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild>
                        <Link href="/login/student">Login</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <div className="flex items-center gap-4">
            <UserIcon className="h-10 w-10 text-primary" />
            <div>
              <CardTitle className="text-3xl font-bold font-headline">
                {profile ? `${profile.firstName} ${profile.lastName}` : 'Your Profile'}
              </CardTitle>
              <CardDescription>View and manage your account details.</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
            {profile ? (
                <>
                    <div className="flex items-center justify-between rounded-lg border p-4 bg-muted/30">
                        <span className="text-muted-foreground">Email</span>
                        <span className="font-semibold">{profile.email}</span>
                    </div>
                     <div className="flex items-center justify-between rounded-lg border p-4 bg-muted/30">
                        <span className="text-muted-foreground">Phone</span>
                        <span className="font-semibold">{profile.phone}</span>
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4 bg-muted/30">
                        <span className="text-muted-foreground">Role</span>
                        <span className="font-semibold capitalize flex items-center gap-2">
                          {profile.userType === 'admin' && <Shield className="h-5 w-5 text-destructive" />}
                          {profile.userType}
                        </span>
                    </div>
                </>
            ) : (
                 <div className="text-center text-muted-foreground py-4">Could not load profile information.</div>
            )}
           <div className="pt-4">
             <Button variant="destructive" onClick={handleLogout} className="w-full">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
             </Button>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
