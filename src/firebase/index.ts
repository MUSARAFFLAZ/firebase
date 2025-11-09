'use client';
import {
  FirebaseApp,
  getApp,
  getApps,
  initializeApp,
  setLogLevel,
} from 'firebase/app';
import { Auth, connectAuthEmulator, getAuth } from 'firebase/auth';
import {
  connectFirestoreEmulator,
  Firestore,
  getFirestore,
} from 'firebase/firestore';

import { firebaseConfig } from './config';

// Initialize Firebase
let app: FirebaseApp;
let auth: Auth;
let firestore: Firestore;

if (!getApps().length) {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  firestore = getFirestore(app);

  if (process.env.NEXT_PUBLIC_EMULATORS_ENABLED === 'true') {
    setLogLevel('debug');
    console.log('Using emulators');
    connectFirestoreEmulator(firestore, 'localhost', 8080);
    connectAuthEmulator(auth, 'http://localhost:9099', {
      disableWarnings: true,
    });
  }
} else {
  app = getApp();
  auth = getAuth(app);
  firestore = getFirestore(app);
}

export const firebaseApp = app;
export const firebaseAuth = auth;
export const firebaseDb = firestore;
