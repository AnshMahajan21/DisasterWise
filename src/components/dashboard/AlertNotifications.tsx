"use client";

import { useEffect, useState, useRef } from 'react';
import { useFirebase, useCollection, useMemoFirebase, useUser } from '@/firebase';
import { collection, query, orderBy, limit, Timestamp } from 'firebase/firestore';
import { AlertCircle, Info, Megaphone, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type Alert = {
  id: string;
  message: string;
  type: 'info' | 'warning' | 'critical';
  timestamp: Timestamp;
};

export default function AlertNotifications() {
  const { firestore } = useFirebase();
  const { user, isUserLoading } = useUser();
  const [showAlert, setShowAlert] = useState(false);
  const [alertData, setAlertData] = useState<Alert | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const alertsQuery = useMemoFirebase(() => {
    // Only create the query if the user is authenticated
    if (!firestore || !user) return null;
    return query(collection(firestore, 'alerts'), orderBy('timestamp', 'desc'), limit(1));
  }, [firestore, user]);

  const { data: alerts, isLoading } = useCollection<Alert>(alertsQuery);

  useEffect(() => {
    if (typeof window !== 'undefined') {
        audioRef.current = new Audio('/alert-sound.mp3');
    }
  }, []);

  useEffect(() => {
    if (user && alerts && alerts.length > 0) {
      const latestAlert = alerts[0];
      const lastDismissedAlertId = localStorage.getItem('lastDismissedAlertId');

      if (latestAlert.id !== lastDismissedAlertId) {
        setAlertData(latestAlert);
        setShowAlert(true);
        if (latestAlert.type === 'critical' || latestAlert.type === 'warning') {
            audioRef.current?.play().catch(error => console.error("Audio playback failed:", error));
        }
      }
    }
  }, [alerts, user]);

  const handleDismiss = () => {
    setShowAlert(false);
    if (alertData) {
      localStorage.setItem('lastDismissedAlertId', alertData.id);
    }
    audioRef.current?.pause();
    if(audioRef.current) audioRef.current.currentTime = 0;
  };

  if (isUserLoading || !showAlert || !alertData || isLoading || !user) {
    return null;
  }

  const alertStyles = {
    info: 'bg-blue-100 border-blue-500 text-blue-800 dark:bg-blue-900/50 dark:border-blue-700 dark:text-blue-300',
    warning: 'bg-yellow-100 border-yellow-500 text-yellow-800 dark:bg-yellow-900/50 dark:border-yellow-700 dark:text-yellow-300',
    critical: 'bg-red-100 border-red-500 text-red-800 dark:bg-red-900/50 dark:border-red-700 dark:text-red-300',
  };
  
  const Icon = {
    info: Info,
    warning: AlertCircle,
    critical: Megaphone,
  }[alertData.type];

  return (
    <div
      className={cn(
        "fixed top-0 left-0 right-0 z-50 p-4 border-b flex items-center justify-between shadow-lg",
        alertStyles[alertData.type]
      )}
    >
      <div className="flex items-center gap-3">
        <Icon className="h-6 w-6" />
        <p className="font-medium">{alertData.message}</p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleDismiss}
        className={cn("h-8 w-8", 
            alertData.type === 'info' && 'hover:bg-blue-200 dark:hover:bg-blue-800',
            alertData.type === 'warning' && 'hover:bg-yellow-200 dark:hover:bg-yellow-800',
            alertData.type === 'critical' && 'hover:bg-red-200 dark:hover:bg-red-800',
        )}
      >
        <X className="h-5 w-5" />
        <span className="sr-only">Dismiss</span>
      </Button>
    </div>
  );
}
