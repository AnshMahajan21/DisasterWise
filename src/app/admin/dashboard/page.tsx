'use client';

import { useFirebase, useDoc, useMemoFirebase } from '@/firebase';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { doc } from 'firebase/firestore';
import { Loader2 } from 'lucide-react';
import SendAlertForm from './SendAlertForm';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function AdminDashboardPage() {
  const { user, isUserLoading, firestore } = useFirebase();
  const router = useRouter();

  const adminRoleRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'roles_admin', user.uid);
  }, [user, firestore]);
  
  const { data: adminRole, isLoading: isAdminRoleLoading } = useDoc(adminRoleRef);

  useEffect(() => {
    // If auth is done loading and there's no user, redirect to login.
    if (!isUserLoading && !user) {
      router.push('/login/admin');
    }
    // If auth and role checks are done, and the user is not an admin, redirect.
    if (!isUserLoading && !isAdminRoleLoading && user && !adminRole) {
       router.push('/');
    }
  }, [user, isUserLoading, adminRole, isAdminRoleLoading, router]);

  if (isUserLoading || isAdminRoleLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="h-16 w-16 animate-spin text-primary" />
      </div>
    );
  }

  // If after loading, the user is not an admin, render nothing while redirect happens.
  if (!user || !adminRole) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
       <div className="max-w-4xl mx-auto">
        <Card>
            <CardHeader>
                <CardTitle className="text-3xl font-bold font-headline">Admin Dashboard</CardTitle>
                <CardDescription>Send emergency alerts to all users.</CardDescription>
            </CardHeader>
            <CardContent>
                 <SendAlertForm />
            </CardContent>
        </Card>
       </div>
    </div>
  );
}
