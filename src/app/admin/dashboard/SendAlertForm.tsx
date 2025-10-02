'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useFirebase, addDocumentNonBlocking } from '@/firebase';
import { collection, serverTimestamp } from 'firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';

const alertSchema = z.object({
  message: z.string().min(10, 'Alert message must be at least 10 characters long.'),
  type: z.enum(['info', 'warning', 'critical']),
});

type AlertFormValues = z.infer<typeof alertSchema>;

export default function SendAlertForm() {
  const { firestore } = useFirebase();
  const { toast } = useToast();
  const [isSending, setIsSending] = useState(false);

  const form = useForm<AlertFormValues>({
    resolver: zodResolver(alertSchema),
    defaultValues: {
      message: '',
      type: 'info',
    },
  });

  async function onSubmit(values: AlertFormValues) {
    if (!firestore) return;
    setIsSending(true);

    const alertsColRef = collection(firestore, 'alerts');
    
    try {
        await addDocumentNonBlocking(alertsColRef, {
            ...values,
            timestamp: serverTimestamp(),
        });

        toast({
            title: 'Alert Sent!',
            description: 'The alert has been broadcast to all users.',
        });
        form.reset();
    } catch (error: any) {
        toast({
            variant: "destructive",
            title: 'Failed to Send Alert',
            description: error.message || 'An unexpected error occurred.',
        });
    } finally {
        setIsSending(false);
    }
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
                <Input placeholder="Enter the alert message here..." {...field} />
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
          {isSending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          Send Alert
        </Button>
      </form>
    </Form>
  );
}
