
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
  const [isClient, setIsClient] = useState(false); // State to track client-side rendering

  // Only run this effect on the client
  useEffect(() => {
    setIsClient(true);
  }, []);

  const alertsQuery = useMemoFirebase(() => {
    // Only create the query if the user is authenticated
    if (!firestore || !user) return null;
    return query(collection(firestore, 'alerts'), orderBy('timestamp', 'desc'), limit(1));
  }, [firestore, user]);

  const { data: alerts, isLoading } = useCollection<Alert>(alertsQuery);

  useEffect(() => {
    if (isClient) {
        // Pre-load the audio
        audioRef.current = new Audio('/alert-sound.mp3');
        audioRef.current.preload = 'auto';
    }
  }, [isClient]);

  useEffect(() => {
    if (isClient && user && alerts && alerts.length > 0) {
      const latestAlert = alerts[0];
      const lastDismissedAlertId = localStorage.getItem('lastDismissedAlertId');

      if (latestAlert.id !== lastDismissedAlertId) {
        setAlertData(latestAlert);
        setShowAlert(true);
        if (latestAlert.type === 'critical' || latestAlert.type === 'warning') {
            audioRef.current?.play().catch(error => {
                // Autoplay is often blocked by browsers until a user interaction.
                // We can ignore this error silently.
                console.log("Audio playback failed, likely due to browser policy:", error);
            });
        }
      }
    }
  }, [alerts, user, isClient]);

  const handleDismiss = () => {
    setShowAlert(false);
    if (alertData) {
      localStorage.setItem('lastDismissedAlertId', alertData.id);
    }
    audioRef.current?.pause();
    if(audioRef.current) audioRef.current.currentTime = 0;
  };

  // Do not render anything on the server or before the client has mounted
  if (!isClient || isUserLoading || !showAlert || !alertData || isLoading || !user) {
    return null;
  }

  const alertStyles = {
    info: 'bg-blue-100 border-blue-500 text-blue-800 dark:bg-blue-900/50 dark:border-blue-700 dark:text-blue-300',
    warning: 'bg-yellow-100 border-yellow-500 text-yellow-800 dark:bg-yellow-900/50 dark:border-yellow-700 dark:text-yellow-300',
    critical: 'bg-red-100 border-red-500 text-red-800 dark:bg-red-900/50 dark:border-red-700 dark:text-red-300 animate-pulse',
  };
  
  const Icon = {
    info: Info,
    warning: AlertCircle,
    critical: Megaphone,
  }[alertData.type];

  return (
    <div
      className={cn(
        "fixed top-5 right-5 z-50 p-4 border flex items-center justify-between shadow-lg rounded-lg max-w-md",
        alertStyles[alertData.type]
      )}
    >
      <div className="flex items-center gap-3">
        <Icon className="h-6 w-6" />
        <div className="flex flex-col">
           <span className="font-bold capitalize">{alertData.type} Alert!</span>
           <p className="font-medium">{alertData.message}</p>
        </div>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={handleDismiss}
        className={cn("h-8 w-8 shrink-0", 
            alertData.type === 'info' && 'hover:bg-blue-200 dark:hover:bg-blue-800',
            alertData.type === 'warning' && 'hover:bg-yellow-200 dark:hover:bg-yellow-800',
            alertData.type === 'critical' && 'hover:bg-red-200 dark:hoverbg-red-800',
        )}
      >
        <X className="h-5 w-5" />
        <span className="sr-only">Dismiss</span>
      </Button>
    </div>
  );
}
