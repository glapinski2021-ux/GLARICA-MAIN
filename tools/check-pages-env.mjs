import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const keys = ['VITE_FIREBASE_API_KEY','VITE_FIREBASE_AUTH_DOMAIN','VITE_FIREBASE_PROJECT_ID','VITE_FIREBASE_APP_ID','VITE_GLARICA_ADMIN_UID','VITE_GLARICA_CONTACT_EMAIL'];

export function validatePagesEnv(env, rules) {
  const issues = keys.filter(key => typeof env[key] !== 'string' || !env[key].trim()).map(key => 'Missing '+key);
  if (issues.length) return issues;
  if (env.VITE_FIREBASE_PROJECT_ID !== 'glarica-main') issues.push('Firebase project mismatch');
  if (env.VITE_FIREBASE_AUTH_DOMAIN !== 'glarica-main.firebaseapp.com') issues.push('Firebase auth domain mismatch');
  if (!/^1:976136559378:web:[a-f0-9]+$/.test(env.VITE_FIREBASE_APP_ID)) issues.push('Firebase app mismatch');
  if (!/^[A-Za-z0-9_-]{1,128}$/.test(env.VITE_GLARICA_ADMIN_UID) ||
      !rules.includes("let adminUid = '"+env.VITE_GLARICA_ADMIN_UID+"';")) issues.push('Admin UID does not match Firestore rules');
  if (!/^[A-Za-z0-9._+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)+$/.test(env.VITE_GLARICA_CONTACT_EMAIL)) issues.push('Invalid public support email');
  if (env.VITE_GLARICA_CONTACT_EMAIL !== 'glaricasuporte@proton.me') issues.push('Public support email differs from approved address');
  return issues;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const issues=validatePagesEnv(process.env,readFileSync(new URL('../firestore.rules',import.meta.url),'utf8'));
  if(issues.length){console.error('Pages configuration invalid:\n'+issues.join('\n'));process.exitCode=1}
  else console.log('Pages public configuration validated; no values printed.');
}
