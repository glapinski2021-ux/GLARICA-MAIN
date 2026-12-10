import assert from 'node:assert/strict';
import { validatePagesEnv, keys } from '../tools/check-pages-env.mjs';
const env={VITE_FIREBASE_API_KEY:'fixture',VITE_FIREBASE_AUTH_DOMAIN:'glarica-main.firebaseapp.com',VITE_FIREBASE_PROJECT_ID:'glarica-main',VITE_FIREBASE_APP_ID:'1:976136559378:web:abcdef',VITE_GLARICA_ADMIN_UID:'qa-admin',VITE_GLARICA_CONTACT_EMAIL:'glaricasuporte@proton.me'};
const rules="let adminUid = 'qa-admin';";
let n=0;
assert.deepEqual(validatePagesEnv(env,rules),[]);n++;
for(const key of keys){assert.ok(validatePagesEnv({...env,[key]:''},rules).length>0);n++}
for(const [key,value] of [['VITE_FIREBASE_PROJECT_ID','other'],['VITE_FIREBASE_AUTH_DOMAIN','example.org'],['VITE_FIREBASE_APP_ID','1:123:web:abcdef'],['VITE_GLARICA_ADMIN_UID','other'],['VITE_GLARICA_CONTACT_EMAIL','other@example.org']]){assert.ok(validatePagesEnv({...env,[key]:value},rules).length>0);n++}
assert.ok(validatePagesEnv(env,"let adminUid = '';").length>0);n++;
console.log('PAGES_ENV_TESTS_PASS='+n);
