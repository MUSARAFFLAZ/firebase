'use client';

import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { errorEmitter } from '@/firebase/error-emitter';

export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handleError = (error: any) => {
      // Create an uncaught exception to surface the error in the Next.js overlay
      setTimeout(() => {
        throw error;
      }, 0);

      toast({
        variant: 'destructive',
        title: 'Firestore Permission Error',
        description:
          'Check the browser console and Next.js overlay for more details.',
      });
    };

    errorEmitter.on('permission-error', handleError);

    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, [toast]);

  return null;
}
