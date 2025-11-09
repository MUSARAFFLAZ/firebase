'use client';
import { firebaseApp, firebaseAuth, firebaseDb } from './index';
import { FirebaseProvider } from './provider';

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <FirebaseProvider
      value={{ app: firebaseApp, auth: firebaseAuth, db: firebaseDb }}
    >
      {children}
    </FirebaseProvider>
  );
}
