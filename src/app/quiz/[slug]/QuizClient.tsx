"use client";

import { useState, useEffect } from "react";
import { modules, type QuizQuestion } from "@/lib/data";
import { notFound, useRouter } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { CheckCircle, XCircle, Loader2, Lightbulb, AlertTriangle } from "lucide-react";
import { generatePersonalizedTips, PersonalizedTipsOutput } from "@/ai/flows/personalized-quiz-tips";
import { useProgress } from "@/hooks/use-progress";
import Link from "next/link";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { useFirebase } from "@/firebase";

type QuizClientProps = {
  slug: string;
};

type UserAnswer = {
  question: string;
  answer: string;
  isCorrect: boolean;
};

export default function QuizClient({ slug }: QuizClientProps) {
  const module = modules.find((m) => m.slug === slug);
  const [questions, setQuestions] = useState<QuizQuestion[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const { user } = useFirebase();

  const { completeModule } = useProgress();

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [tips, setTips] = useState<PersonalizedTipsOutput | null>(null);
  const [isLoadingTips, setIsLoadingTips] = useState(false);

  useEffect(() => {
    const storedQuestions = sessionStorage.getItem(`quiz-${slug}`);
    if (storedQuestions) {
      try {
        const parsedQuestions = JSON.parse(storedQuestions);
        if (Array.isArray(parsedQuestions) && parsedQuestions.length > 0) {
          setQuestions(parsedQuestions);
        } else {
           router.push(`/modules/${slug}`);
        }
      } catch (error) {
        console.error("Failed to parse quiz questions from session storage", error);
        router.push(`/modules/${slug}`);
      }
    } else {
      // If there are no questions in session storage, redirect to the module page
      router.push(`/modules/${slug}`);
    }
    setIsLoading(false);
  }, [slug, router]);

  if (isLoading) {
    return (
        <div className="flex flex-col justify-center items-center h-screen gap-4">
            <Loader2 className="h-16 w-16 animate-spin text-primary" />
            <p className="text-lg text-muted-foreground">Loading Quiz...</p>
        </div>
    )
  }

  if (!module || !questions) {
    // This case will be handled by the redirect logic, but it's a good safeguard.
    return notFound();
  }

  const handleNextQuestion = () => {
    if (selectedAnswer === null) return;

    const isCorrect = selectedAnswer === questions[currentQuestionIndex].correctAnswer;
    const newAnswer: UserAnswer = {
      question: questions[currentQuestionIndex].question,
      answer: selectedAnswer,
      isCorrect,
    };
    setUserAnswers([...userAnswers, newAnswer]);

    if (isCorrect) {
      setScore(score + 1);
    }

    setSelectedAnswer(null);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizFinished(true);
      completeModule(slug);
    }
  };

  const handleGetTips = async () => {
    setIsLoadingTips(true);
    setTips(null);
    try {
      // In a real app, this would be from user profile.
      const result = await generatePersonalizedTips({ quizResponses: userAnswers, userLocation: user?.displayName || "India" });
      setTips(result);
    } catch (error) {
      console.error("Failed to generate tips:", error);
    }
    setIsLoadingTips(false);
  };
  
  const progressValue = (currentQuestionIndex / questions.length) * 100;

  if (quizFinished) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-bold font-headline">Quiz Complete!</CardTitle>
          <CardDescription>
            You scored {score} out of {questions.length}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 mb-6">
            {questions.map((q, index) => {
              const userAnswer = userAnswers[index];
              return (
                <div key={index} className="p-4 border rounded-lg">
                  <p className="font-semibold">{q.question}</p>
                  <p className={`flex items-center mt-2 ${userAnswer.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                    {userAnswer.isCorrect ? <CheckCircle className="mr-2 h-5 w-5"/> : <XCircle className="mr-2 h-5 w-5"/>}
                    Your answer: {userAnswer.answer}
                  </p>
                  {!userAnswer.isCorrect && (
                    <p className="text-sm text-muted-foreground mt-1">
                      Correct answer: {q.correctAnswer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {!tips && (
            <div className="text-center">
              <Button onClick={handleGetTips} disabled={isLoadingTips}>
                {isLoadingTips && <Loader2 className="mr-2 h-4 w-4 animate-spin"/>}
                Get Personalized Tips
              </Button>
            </div>
          )}

          {isLoadingTips && (
            <div className="flex justify-center items-center mt-6">
                <Loader2 className="h-8 w-8 animate-spin text-primary"/>
                <p className="ml-2">Generating your tips...</p>
            </div>
          )}
          
          {tips && tips.personalizedTips.length > 0 && (
             <Alert className="mt-6 bg-accent/50 border-accent">
                <Lightbulb className="h-4 w-4 text-accent-foreground" />
                <AlertTitle className="font-headline text-accent-foreground">Personalized Preparedness Tips</AlertTitle>
                <AlertDescription>
                  <ul className="list-disc pl-5 mt-2 space-y-2">
                    {tips.personalizedTips.map((tip, index) => (
                        <li key={index}>{tip}</li>
                    ))}
                  </ul>
                </AlertDescription>
              </Alert>
          )}

          {tips && tips.personalizedTips.length === 0 && (
             <Alert className="mt-6 bg-green-100 border-green-400 text-green-800 dark:bg-green-900/50 dark:border-green-700 dark:text-green-300">
                <CheckCircle className="h-4 w-4" />
                <AlertTitle className="font-headline">Excellent Work!</AlertTitle>
                <AlertDescription>
                  You answered all questions correctly. Keep up the great work on being prepared!
                </AlertDescription>
              </Alert>
          )}

          <div className="mt-8 flex justify-center gap-4">
              <Button asChild variant="outline">
                <Link href="/modules">Back to Modules</Link>
              </Button>
               <Button asChild>
                <Link href="/">Go to Dashboard</Link>
              </Button>
          </div>

        </CardContent>
      </Card>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <Progress value={progressValue} className="w-full mb-4" />
        <CardTitle className="text-2xl font-bold font-headline">{module.title} Quiz</CardTitle>
        <CardDescription>
          Question {currentQuestionIndex + 1} of {questions.length}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form>
          <fieldset>
            <legend className="text-lg font-semibold mb-4">{currentQuestion.question}</legend>
            <RadioGroup
              value={selectedAnswer ?? ''}
              onValueChange={setSelectedAnswer}
              className="space-y-2"
            >
              {currentQuestion.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={`q${currentQuestionIndex}-o${index}`} />
                  <Label htmlFor={`q${currentQuestionIndex}-o${index}`} className="flex-1">
                    {option}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </fieldset>
        </form>
        <div className="mt-6 flex justify-end">
          <Button onClick={handleNextQuestion} disabled={selectedAnswer === null}>
            {currentQuestionIndex < questions.length - 1 ? 'Next' : 'Submit'}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
