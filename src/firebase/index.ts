
'use client';

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, onAuthStateChanged } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore'

// IMPORTANT: DO NOT MODIFY THIS FUNCTION
export function initializeFirebase() {
  const firebaseConfig = {
    "projectId": "studio-4129370025-67adf",
    "appId": "1:885679434781:web:143cd9a061a77384416af4",
    "apiKey": "AIzaSyCzmxIECeQJoHwaq1aYnnwIGJYZeQ34Rno",
    "authDomain": "studio-4129370025-67adf.firebaseapp.com",
    "measurementId": "",
    "messagingSenderId": "885679434781"
  };
  
  if (!getApps().length) {
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    
    // optional: verify user login
    onAuthStateChanged(auth, (user) => {
      if (user) console.log("Logged in:", user.uid);
      else console.log("Not logged in");
    });
    
    return getSdks(app);
  }

  // If already initialized, return the SDKs with the already initialized App
  return getSdks(getApp());
}

export function getSdks(firebaseApp: FirebaseApp) {
  return {
    firebaseApp,
    auth: getAuth(firebaseApp),
    firestore: getFirestore(firebaseApp)
  };
}

export * from './provider';
export * from './client-provider';
export * from './firestore/use-collection';
export * from './firestore/use-doc';
export * from './non-blocking-updates';
export * from './non-blocking-login';
export * from './errors';
export * from './error-emitter';
