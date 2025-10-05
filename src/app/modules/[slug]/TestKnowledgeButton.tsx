'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { ListChecks, Loader2 } from 'lucide-react';
import { generateQuiz } from '@/ai/flows/quiz-generator';
import type { Module } from '@/lib/types';

type TestKnowledgeButtonProps = {
  module: Module;
};

export default function TestKnowledgeButton({ module }: TestKnowledgeButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleTestKnowledge = async () => {
    setIsLoading(true);
    try {
      const quiz = await generateQuiz({
        moduleTitle: module.title,
        moduleContent: module.content,
      });
      // Store the generated quiz in session storage to pass it to the quiz page
      sessionStorage.setItem(`quiz-${module.slug}`, JSON.stringify(quiz.questions));
      router.push(`/quiz/${module.slug}`);
    } catch (error) {
      console.error('Failed to generate quiz:', error);
      // Optionally show a toast notification for the error
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button onClick={handleTestKnowledge} disabled={isLoading} size="lg">
      {isLoading ? (
        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
      ) : (
        <ListChecks className="mr-2 h-5 w-5" />
      )}
      {isLoading ? 'Generating Quiz...' : 'Test Your Knowledge'}
    </Button>
  );
}
