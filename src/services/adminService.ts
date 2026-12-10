import { collection, doc, getDocFromServer, getDocsFromServer, limit, orderBy, query, runTransaction, startAfter, type QueryDocumentSnapshot } from 'firebase/firestore';
import { getFirebaseServices } from './firebaseClient';
import { verifyReleaseAsset } from './githubReleases';
import { buildDraft, type Metadata } from '../types/adminModel';
export type { Metadata } from '../types/adminModel';
import { isCatalogSoftware, isCatalogVersion, isReleaseAsset, validSlug, type CatalogSoftware, type CatalogVersion, type ReleaseAsset } from '../types/catalog';

export const configuredAdminUid = (import.meta.env.VITE_GLARICA_ADMIN_UID || '').trim();
export async function assertAdmin() {
  const { auth, db } = getFirebaseServices();
  const user = auth.currentUser;
  if (!configuredAdminUid || !user || user.uid !== configuredAdminUid || !user.emailVerified) throw Error('Acesso administrativo não autorizado.');
  const token = await user.getIdTokenResult();
  if (token.signInProvider !== 'google.com') throw Error('Entre com a conta Google autorizada.');
  return db;
}

export async function listAdminPrograms(cursor?:QueryDocumentSnapshot) {
  const db=await assertAdmin();
  const base=collection(db,'softwares');
  const q=cursor?query(base,orderBy('updatedAt','desc'),startAfter(cursor),limit(30)):query(base,orderBy('updatedAt','desc'),limit(30));
  const result=await getDocsFromServer(q);
  const items=result.docs.map(x=>{const data=x.data();if(!isCatalogSoftware(data,x.id))throw Error('Registro inválido: '+x.id);return data});
  return {items,cursor:result.docs.at(-1),hasMore:result.size===30};
}
export async function saveMetadata(metadata:Metadata,create:boolean){
  const db=await assertAdmin();
  if(!validSlug(metadata.slug))throw Error('Identificador inválido.');
  const ref=doc(db,'softwares',metadata.slug);
  return runTransaction(db,async tx=>{
    const snap=await tx.get(ref);
    if(create){if(snap.exists())throw Error('Já existe um programa com esse identificador.');tx.set(ref,buildDraft(metadata));return}
    if(!snap.exists())throw Error('Programa não encontrado.');
    const old=snap.data();if(!isCatalogSoftware(old,snap.id))throw Error('Registro inválido.');
    const next={...old,...metadata,updatedAt:Math.max(Date.now(),old.updatedAt)};
    if(!isCatalogSoftware(next,metadata.slug))throw Error('Campos inválidos.');
    tx.set(ref,next);
  });
}
export async function listAdminVersions(slug:string){
  const db=await assertAdmin();
  const result=await getDocsFromServer(query(collection(db,'softwares',slug,'versions'),limit(100)));
  return result.docs.map(x=>{const data=x.data();if(!isCatalogVersion(data,x.id))throw Error('Versão inválida.');return data}).sort((a,b)=>b.release.releaseDate-a.release.releaseDate);
}
export async function saveVersion(slug:string,release:ReleaseAsset,makeCurrent:boolean){
  const db=await assertAdmin();if(!validSlug(slug)||!isReleaseAsset(release))throw Error('Metadados da versão inválidos.');
  await verifyReleaseAsset(release);
  const parent=doc(db,'softwares',slug), child=doc(parent,'versions',release.version);
  await runTransaction(db,async tx=>{
    const snap=await tx.get(parent),version=await tx.get(child);
    const old=snap.data();if(!snap.exists()||!isCatalogSoftware(old,slug))throw Error('Salve o rascunho primeiro.');
    if(version.exists())throw Error('Esta versão já existe; use um identificador novo.');
    tx.set(child,{published:makeCurrent&&old.published,release} satisfies CatalogVersion);
    if(makeCurrent)tx.update(parent,{currentRelease:release,updatedAt:Math.max(Date.now(),old.updatedAt)});
  });
}
function sameRelease(a:ReleaseAsset,b:ReleaseAsset){return Object.entries(a).every(([key,value])=>b[key as keyof ReleaseAsset]===value)}
export async function setPublished(slug:string,published:boolean){
  const db=await assertAdmin();if(!validSlug(slug))throw Error('Identificador inválido.');
  const ref=doc(db,'softwares',slug);
  let verified:ReleaseAsset|null=null;
  if(published){const data=(await getDocFromServer(ref)).data();if(!isCatalogSoftware(data,slug)||!data.currentRelease)throw Error('Cadastre uma versão válida antes de publicar.');verified=data.currentRelease;await verifyReleaseAsset(verified)}
  await runTransaction(db,async tx=>{
    const snap=await tx.get(ref),old=snap.data();if(!isCatalogSoftware(old,slug))throw Error('Programa inválido.');
    if(published){
      if(!old.currentRelease||!verified||!sameRelease(verified,old.currentRelease))throw Error('A versão atual mudou. Atualize e tente novamente.');
      const vr=doc(ref,'versions',old.currentRelease.version),v=await tx.get(vr);
      const value=v.data();
      if(!v.exists()||!isCatalogVersion(value,vr.id)||!Object.entries(old.currentRelease).every(([k,x])=>value.release[k as keyof ReleaseAsset]===x))throw Error('Versão atual não corresponde ao histórico.');
      tx.update(vr,{published:true});
    }
    tx.update(ref,{published,updatedAt:Math.max(Date.now(),old.updatedAt)});
  });
}
export async function changeVersion(slug:string,version:string,action:'publish'|'hide'|'current'|'delete'){
  const db=await assertAdmin();if(!validSlug(slug)||!/^[A-Za-z0-9][A-Za-z0-9._-]{0,63}$/.test(version))throw Error('Identificador inválido.');
  const parent=doc(db,'softwares',slug),child=doc(parent,'versions',version);
  let verified:ReleaseAsset|null=null;
  if(action==='publish'||action==='current'){const data=(await getDocFromServer(child)).data();if(!isCatalogVersion(data,version))throw Error('Versão inválida.');verified=data.release;await verifyReleaseAsset(verified)}
  await runTransaction(db,async tx=>{
    const p=await tx.get(parent),v=await tx.get(child),old=p.data(),data=v.data();
    if(!isCatalogSoftware(old,slug)||!isCatalogVersion(data,version))throw Error('Registro inválido.');
    if((action==='publish'||action==='current')&&(!verified||!sameRelease(verified,data.release)))throw Error('A versão mudou. Atualize e tente novamente.');
    if((action==='hide'||action==='delete')&&old.currentRelease?.version===version)throw Error('Selecione outra versão atual primeiro.');
    if(action==='delete')tx.delete(child);
    else if(action==='current'){tx.update(parent,{currentRelease:data.release,updatedAt:Math.max(Date.now(),old.updatedAt)});if(old.published)tx.update(child,{published:true});}
    else tx.update(child,{published:action==='publish'});
  });
}
