import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};

export function isFirebaseConfigured(): boolean {
  return Object.values(config).every(
    (value) => typeof value === 'string' && value.trim().length > 0
  );
}

/** Lazy initialization: the local prototype does not connect automatically. */
export function getFirebaseServices() {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase configuration is missing.');
  }
  const app = getApps().some((item) => item.name === '[DEFAULT]')
    ? getApp()
    : initializeApp(config);
  if (app.options.projectId !== config.projectId) {
    throw new Error('Firebase project configuration mismatch.');
  }
  return { app, auth: getAuth(app), db: getFirestore(app) };
}

export function createGoogleProvider(): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return provider;
}
