
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useFirebase } from '@/firebase';
import { Loader2, Send } from 'lucide-react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const formSchema = z.object({
  message: z.string().min(10, 'Alert message must be at least 10 characters.'),
  type: z.enum(['info', 'warning', 'critical']),
});

export default function SendAlertForm() {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { firestore } = useFirebase();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: '',
      type: 'info',
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    try {
      const alertsCollection = collection(firestore, 'alerts');
      const newAlert = {
        message: values.message,
        type: values.type,
        timestamp: serverTimestamp(),
      };
      
      await addDoc(alertsCollection, newAlert).catch(err => {
         const permissionError = new FirestorePermissionError({
            path: alertsCollection.path,
            operation: 'create',
            requestResourceData: newAlert,
        });
        errorEmitter.emit('permission-error', permissionError);
        throw permissionError; // re-throw to be caught by outer catch
      });

      toast({
        title: 'Alert Sent Successfully',
        description: `Your "${values.type}" alert has been broadcasted.`,
      });
      form.reset();
    } catch (error) {
      console.error('Failed to send alert:', error);
      toast({
        variant: 'destructive',
        title: 'Failed to Send Alert',
        description: 'You may not have the required permissions. Please contact support.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Broadcast a New Alert</CardTitle>
        <CardDescription>This message will be sent to all users immediately.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Alert Message</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Enter the alert message..." {...field} />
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
            <Button type="submit" disabled={isLoading}>
              {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
              Send Alert
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
