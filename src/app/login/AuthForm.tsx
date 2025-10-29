
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Loader2, LogIn, UserPlus, Eye, EyeOff } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useFirebase } from '@/firebase';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, AuthErrorCodes } from "firebase/auth";
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const loginSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters long." }),
});

const registerSchema = z.object({
  firstName: z.string().min(1, { message: "First name is required." }),
  lastName: z.string().min(1, { message: "Last name is required." }),
  phone: z.string().min(10, { message: "Please enter a valid phone number." }),
  email: z.string().email({ message: "Please enter a valid email address." }),
  password: z
    .string()
    .min(6, { message: "Password must be at least 6 characters long." }),
});

type AuthFormProps = {
  userType: 'student' | 'admin';
  isRegisterPage?: boolean;
  titleOverride?: string;
};

export function AuthForm({ userType, isRegisterPage = false, titleOverride }: AuthFormProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { toast } = useToast();
  const { firestore } = useFirebase();
  const router = useRouter();

  if (isRegisterPage && userType === 'admin') {
    // Admins/teachers cannot register through the public form.
    // This is a safeguard. The link to this page should also be removed.
    if (typeof window !== 'undefined') {
      router.push('/login/admin');
    }
    return null;
  }

  const formSchema = isRegisterPage ? registerSchema : loginSchema;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
      ...(isRegisterPage && { firstName: "", lastName: "", phone: "" }),
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    const auth = getAuth();
    const { email, password } = values;

    try {
      if (isRegisterPage) {
        if (userType === 'admin') {
          throw new Error("Teacher registration is not allowed.");
        }
        const registrationValues = values as z.infer<typeof registerSchema>;
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        if (user && firestore) {
          const userDocRef = doc(firestore, 'users', user.uid);
          // Using standard setDoc for reliability on registration
          await setDoc(userDocRef, {
            id: user.uid,
            email: user.email,
            firstName: registrationValues.firstName,
            lastName: registrationValues.lastName,
            phone: registrationValues.phone,
            userType: 'student', // Always register as student
            createdAt: serverTimestamp(),
          }, { merge: true });
        }
        toast({
          title: "Registration Successful",
          description: "You have been successfully registered.",
        });
        router.push('/');
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({
          title: "Login Successful",
          description: "Welcome back!",
        });
        router.push(userType === 'admin' ? '/admin/dashboard' : '/');
      }
    } catch (error: any) {
      let description = "An unexpected error occurred. Please try again.";
      if (error.code === AuthErrorCodes.EMAIL_EXISTS) {
        description = "This email is already in use. Please log in or use a different email.";
      } else if (error.code === AuthErrorCodes.INVALID_LOGIN_CREDENTIALS || error.code === 'auth/invalid-credential') {
        description = "Invalid email or password. Please check your details and try again.";
      } else if (error.code === AuthErrorCodes.WEAK_PASSWORD) {
        description = "The password is too weak. Please use at least 6 characters."
      } else {
        console.error("Authentication or Firestore error:", error);
        description = "An error occurred while setting up your profile. Please try again."
      }

      toast({
        variant: "destructive",
        title: isRegisterPage ? "Registration Failed" : "Login Failed",
        description,
      });
    } finally {
      setIsLoading(false);
    }
  }

  const userTypeDisplay = userType === 'admin' ? 'Teacher' : 'Student';
  const title = titleOverride ?? (isRegisterPage ? `Register as ${userTypeDisplay}` : `Login as ${userTypeDisplay}`);
  const description = isRegisterPage
    ? 'Create your account to get started.'
    : 'Enter your details to access your dashboard.';
  const buttonText = isRegisterPage ? 'Register' : 'Login';
  
  const showRegistrationLink = !isRegisterPage && userType === 'student';

  return (
    <Card className="w-full max-w-md shadow-2xl">
      <CardHeader className="text-center">
        <div className="flex justify-center items-center mb-4">
            {isRegisterPage ? <UserPlus className="h-10 w-10 text-primary"/> : <LogIn className="h-10 w-10 text-primary" />}
        </div>
        <CardTitle className="text-2xl font-bold font-headline text-primary">{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            {isRegisterPage && (
              <>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <FormField
                    control={form.control}
                    name="firstName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>First Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your first name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="lastName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Last Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your last name"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                 <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                          <Input
                            type="tel"
                            placeholder="Your phone number"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
              </>
            )}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email Address</FormLabel>
                  <FormControl>
                    <Input
                      type="email"
                      placeholder="name@example.com"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <div className="relative">
                    <FormControl>
                      <Input
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        {...field}
                      />
                    </FormControl>
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" />
                      ) : (
                        <Eye className="h-5 w-5" />
                      )}
                    </button>
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading && (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              )}
              {buttonText}
            </Button>
          </form>
        </Form>
        <div className="mt-4 text-center text-sm space-x-2">
            {showRegistrationLink && (
                 <Link href="/register/student" className="underline">
                    Don't have an account? Register
                </Link>
            )}
            {!isRegisterPage && userType === 'admin' && (
                <span className="text-muted-foreground">Teachers must be pre-verified and cannot register here.</span>
            )}
            {isRegisterPage && (
                 <Link href="/login/student" className="underline">
                    Already have an account? Login
                </Link>
            )}
            {!isRegisterPage && <span className="text-muted-foreground">|</span>}
           <Link href={userType === 'student' ? '/login/admin' : '/login/student'} className="underline">
            {userType === 'student' ? 'Teacher Login' : 'Student Login'}
          </Link>
        </div>
      </CardContent>
    </Card>
  );
}
