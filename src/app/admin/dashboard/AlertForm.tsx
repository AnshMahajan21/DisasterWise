"use client";

import { useState, useEffect } from "react";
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
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useFirebase, addDocumentNonBlocking, useUser, useDoc, useMemoFirebase } from "@/firebase";
import { collection, serverTimestamp, doc } from "firebase/firestore";
import { useRouter } from "next/navigation";

const alertSchema = z.object({
  message: z.string().min(10, "Message must be at least 10 characters.").max(280, "Message cannot exceed 280 characters."),
  type: z.enum(["info", "warning", "critical"], {
    required_error: "You need to select a notification type.",
  }),
});

type AlertFormValues = z.infer<typeof alertSchema>;

export default function AlertForm() {
  const [isSending, setIsSending] = useState(false);
  const { toast } = useToast();
  const { firestore } = useFirebase();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);
  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const form = useForm<AlertFormValues>({
    resolver: zodResolver(alertSchema),
    defaultValues: {
      message: "",
      type: "info",
    },
  });

  useEffect(() => {
    const isLoading = isUserLoading || isProfileLoading;
    if (!isLoading && userProfile?.userType !== 'admin') {
      toast({
        variant: "destructive",
        title: "Access Denied",
        description: "You do not have permission to view this page.",
      });
      router.push("/");
    }
  }, [user, userProfile, isUserLoading, isProfileLoading, router, toast]);

  async function onSubmit(values: AlertFormValues) {
    if (!firestore) return;

    setIsSending(true);
    const alertsCollectionRef = collection(firestore, 'alerts');
    const alertData = {
      ...values,
      timestamp: serverTimestamp(),
    };

    addDocumentNonBlocking(alertsCollectionRef, alertData);

    toast({
      title: "Alert Sent",
      description: "Your notification has been sent to all students.",
    });
    form.reset();
    setIsSending(false);
  }

  if (isUserLoading || isProfileLoading) {
     return (
      <div className="flex justify-center items-center h-40">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  if (userProfile?.userType !== 'admin') {
      return null; // Redirect is handled by useEffect
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="message"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Alert Message</FormLabel>
              <FormControl>
                <Textarea
                  placeholder="Enter your notification message here..."
                  className="resize-none"
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="type"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Alert Type</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select an alert type" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  <SelectItem value="info">Info</SelectItem>
                  <SelectItem value="warning">Warning</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <Button type="submit" disabled={isSending}>
          {isSending ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : null}
          Send Alert
        </Button>
      </form>
    </Form>
  );
}
