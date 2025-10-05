'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';

// This page is deprecated. Admins/teachers cannot register through a public form.
// They must be created manually or through a secure backend process.
export default function AdminRegisterPage() {
  const router = useRouter();

  useEffect(() => {
    // Redirect users away from this page to the teacher login page.
    router.replace('/login/admin');
  }, [router]);

  // Display a loading spinner while redirecting.
  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4 bg-blue-100 dark:bg-blue-900/10">
      <div className="flex items-center gap-4 text-lg">
        <Loader2 className="h-8 w-8 animate-spin" />
        <p>Redirecting to teacher login...</p>
      </div>
    </div>
  );
}
