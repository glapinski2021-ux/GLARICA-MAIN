import { getApp, getApps, initializeApp } from 'firebase/app';
const config = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
};
export function isFirebaseConfigured(): boolean {
  return Object.values(config).every(value=>typeof value==='string'&&value.trim().length>0);
}
export function getFirebaseApp(){
  if(!isFirebaseConfigured())throw Error('Firebase configuration is missing.');
  const app=getApps().some(item=>item.name==='[DEFAULT]')?getApp():initializeApp(config);
  if(app.options.projectId!==config.projectId)throw Error('Firebase project configuration mismatch.');
  return app;
}
