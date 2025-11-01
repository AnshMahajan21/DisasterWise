
'use client';

import { useFirebase, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, Timestamp } from 'firebase/firestore';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, AlertCircle, Info, Megaphone, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { formatDistanceToNow } from 'date-fns';
import { useUser } from '@/firebase';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

type Alert = {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'critical';
  timestamp: Timestamp;
};

const alertConfig = {
  info: {
    icon: Info,
    style: 'bg-blue-50 border-blue-200 dark:bg-blue-900/20 dark:border-blue-700',
    iconStyle: 'text-blue-500',
  },
  warning: {
    icon: AlertCircle,
    style: 'bg-yellow-50 border-yellow-200 dark:bg-yellow-900/20 dark:border-yellow-700',
    iconStyle: 'text-yellow-500',
  },
  critical: {
    icon: Megaphone,
    style: 'bg-red-50 border-red-200 dark:bg-red-900/20 dark:border-red-700',
    iconStyle: 'text-red-500',
  },
};

export default function AlertsPage() {
  const { firestore } = useFirebase();
  const { user, isUserLoading } = useUser();

  const alertsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'alerts'), orderBy('timestamp', 'desc'));
  }, [firestore, user]);

  const { data: alerts, isLoading } = useCollection<Alert>(alertsQuery);
  
  if (isUserLoading) {
    return (
      <div className="flex justify-center items-center py-10">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    )
  }
  
  if (!user) {
    return (
       <div className="container mx-auto px-4 py-8 text-center">
            <Card className="max-w-md mx-auto">
                <CardHeader>
                    <CardTitle>Access Denied</CardTitle>
                    <CardDescription>You must be logged in to view alerts.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button asChild>
                        <Link href="/login/student">Login</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
             <AlertTriangle className="w-8 h-8 text-primary" />
             <div>
                <CardTitle className="text-3xl font-bold font-headline">Alert History</CardTitle>
                <CardDescription>A log of all broadcasted alerts.</CardDescription>
             </div>
          </div>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex justify-center items-center py-10">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <p className="ml-2 text-muted-foreground">Loading Alerts...</p>
            </div>
          )}

          {!isLoading && (!alerts || alerts.length === 0) && (
             <div className="text-center py-10">
                <p className="text-muted-foreground">No alerts have been sent yet.</p>
            </div>
          )}

          {alerts && alerts.length > 0 && (
            <div className="space-y-4">
              {alerts.map((alert) => {
                const config = alertConfig[alert.type];
                const Icon = config.icon;
                return (
                  <div key={alert.id} className={cn('p-4 border rounded-lg flex items-start gap-4', config.style)}>
                    <Icon className={cn('w-6 h-6 mt-1', config.iconStyle)} />
                    <div className="flex-1">
                      <p className="font-semibold text-lg">{alert.message}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatDistanceToNow(alert.timestamp.toDate(), { addSuffix: true })}
                      </p>
                    </div>
                     <p className="text-sm font-semibold capitalize">{alert.type}</p>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
