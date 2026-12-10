import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getFirebaseApp } from './firebaseApp';
export { isFirebaseConfigured } from './firebaseApp';
export function getFirebaseServices(){
  const app=getFirebaseApp();
  return {app,auth:getAuth(app),db:getFirestore(app)};
}
export function createGoogleProvider(): GoogleAuthProvider {
  const provider=new GoogleAuthProvider();
  provider.setCustomParameters({prompt:'select_account'});
  return provider;
}
