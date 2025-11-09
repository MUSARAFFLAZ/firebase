'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

import { handleConsultationRequest } from '@/app/actions';
import { AnalyzeConsultationRequestOutput } from '@/ai/flows/analyze-consultation-request';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Wand2 } from 'lucide-react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';

const formSchema = z.object({
  companyName: z.string().min(2, { message: 'Company name must be at least 2 characters.' }),
  contactInformation: z.string().email({ message: 'Please enter a valid email address.' }),
  businessNeeds: z.string().min(20, { message: 'Please describe your needs in at least 20 characters.' }),
});

type FormValues = z.infer<typeof formSchema>;

export function ConsultationSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [analysis, setAnalysis] = useState<AnalyzeConsultationRequestOutput | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      companyName: '',
      contactInformation: '',
      businessNeeds: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsSubmitting(true);
    try {
      const result = await handleConsultationRequest(values);
      if (result.success && result.analysis) {
        setAnalysis(result.analysis);
        form.reset();
      } else {
        throw new Error(result.error || 'An unknown error occurred.');
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Submission Failed',
        description: error instanceof Error ? error.message : 'Could not process your request. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <>
      <section id="consultation" className="py-16 sm:py-24">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
             <div className="max-w-xl">
               <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
                 Ready to Elevate Your Infrastructure?
               </h2>
               <p className="mt-4 text-lg text-muted-foreground">
                 Connect with our cloud solutions experts to discuss your unique business challenges. We'll help you design a tailored strategy to accelerate innovation, enhance security, and optimize costs.
               </p>
                <div className="mt-8 flex items-start gap-4 rounded-lg border bg-secondary/30 p-4">
                    <Wand2 className="h-8 w-8 text-primary flex-shrink-0 mt-1"/>
                    <div>
                        <h3 className="font-semibold">AI-Powered Analysis</h3>
                        <p className="text-sm text-muted-foreground">Submit your request and our AI will instantly generate a summary of your needs, ensuring our experts are fully prepared for your consultation.</p>
                    </div>
                </div>
             </div>
            <Card className="shadow-2xl">
              <CardHeader>
                <CardTitle>Request a Consultation</CardTitle>
                <CardDescription>Fill out the form below and an expert will be in touch shortly.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                      control={form.control}
                      name="companyName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Company, Inc." {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="contactInformation"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Contact Email</FormLabel>
                          <FormControl>
                            <Input placeholder="name@yourcompany.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="businessNeeds"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Business Needs</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Describe your project, goals, and any current challenges..."
                              className="min-h-[120px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full" disabled={isSubmitting}>
                      {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Submit Request
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Dialog open={!!analysis} onOpenChange={(open) => !open && setAnalysis(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Wand2 className="h-5 w-5 text-primary"/>
              AI-Powered Consultation Analysis
            </DialogTitle>
            <DialogDescription>
              Your request has been received. Here's an AI-generated summary of your business needs that will be shared with our consultation representative.
            </DialogDescription>
          </DialogHeader>
          <div className="my-4 rounded-md border bg-secondary/50 p-4">
            <p className="text-sm text-foreground">{analysis?.summary}</p>
          </div>
          <DialogFooter>
            <Button onClick={() => setAnalysis(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
