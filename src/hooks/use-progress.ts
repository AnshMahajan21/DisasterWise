"use client";

import { useState, useEffect, useCallback } from 'react';

const PROGRESS_KEY = 'resilienceHubProgress';

type Progress = {
  completedModules: string[];
};

export const useProgress = () => {
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const item = window.localStorage.getItem(PROGRESS_KEY);
      if (item) {
        const progress: Progress = JSON.parse(item);
        setCompletedModules(progress.completedModules || []);
      }
    } catch (error) {
      console.warn('Error reading from localStorage', error);
      setCompletedModules([]);
    }
    setIsLoaded(true);
  }, []);

  const completeModule = useCallback((moduleSlug: string) => {
    setCompletedModules((prev) => {
      const newCompleted = Array.from(new Set([...prev, moduleSlug]));
      try {
        const newProgress: Progress = { completedModules: newCompleted };
        window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(newProgress));
      } catch (error) {
        console.warn('Error writing to localStorage', error);
      }
      return newCompleted;
    });
  }, []);
  
  return { completedModules, completeModule, isLoaded };
};
