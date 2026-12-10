import { collection, doc, documentId, getDocs, limit, orderBy, query, startAfter, where, type QueryDocumentSnapshot } from 'firebase/firestore/lite';
import { getFirebaseApp } from './firebaseApp';
import { getFirestore } from 'firebase/firestore/lite';
import { isCatalogSoftware, isCatalogVersion, validSlug, type CatalogSoftware, type ReleaseAsset } from '../types/catalog';

export type PublicSoftware = CatalogSoftware & { published: true; currentRelease: ReleaseAsset };
export type CatalogPage = { items: PublicSoftware[]; cursor: QueryDocumentSnapshot | null; hasMore: boolean; mode: 'updated' | 'id' };
const PAGE_SIZE = 24;
const TTL = 120_000;
let cache: { page: CatalogPage; expires: number } | undefined;
let pending: Promise<CatalogPage> | undefined;

function deadline<T>(work:Promise<T>):Promise<T> {
  return new Promise((resolve,reject)=>{
    const timer=setTimeout(()=>reject(new Error('Firestore request timed out')),12000);
    work.then(value=>{clearTimeout(timer);resolve(value)},error=>{clearTimeout(timer);reject(error)});
  });
}

function decode(snapshot: QueryDocumentSnapshot): PublicSoftware | null {
  const data: unknown = snapshot.data();
  return isCatalogSoftware(data, snapshot.id) && data.published && data.currentRelease
    ? data as PublicSoftware : null;
}

async function fetchPage(mode: CatalogPage['mode'], cursor?: QueryDocumentSnapshot): Promise<CatalogPage> {
  const db = getFirestore(getFirebaseApp());
  const base = collection(db, 'softwares');
  const sorted = mode === 'updated' ? orderBy('updatedAt', 'desc') : orderBy(documentId());
  const q = cursor ? query(base, where('published','==',true), sorted, startAfter(cursor), limit(PAGE_SIZE))
    : query(base, where('published','==',true), sorted, limit(PAGE_SIZE));
  const result = await deadline(getDocs(q));
  return { items: result.docs.map(decode).filter((item): item is PublicSoftware => item !== null), cursor: result.docs.at(-1) ?? null, hasMore: result.size === PAGE_SIZE, mode };
}

export function getCatalog(force = false): Promise<CatalogPage> {
  if (!force && cache && cache.expires > Date.now()) return Promise.resolve(cache.page);
  if (pending) return pending;
  pending = fetchPage('updated').catch((e: unknown) => {
    if (typeof e === 'object' && e !== null && 'code' in e && e.code === 'failed-precondition') return fetchPage('id');
    throw e;
  }).then(page => { cache = { page, expires: Date.now()+TTL }; return page; })
    .finally(() => { pending = undefined; });
  return pending;
}

export async function getNextCatalogPage(previous: CatalogPage): Promise<CatalogPage> {
  if (!previous.hasMore || !previous.cursor) return { items: [], cursor:null, hasMore:false, mode:previous.mode };
  return fetchPage(previous.mode, previous.cursor);
}

export async function getPublishedSoftware(slug: string): Promise<PublicSoftware | null> {
  if (!validSlug(slug)) return null;
  const cached = cache && cache.expires > Date.now() ? cache.page.items.find(x => x.slug === slug) : undefined;
  if (cached) return cached;
  const db = getFirestore(getFirebaseApp());
  const result = await deadline(getDocs(query(collection(db,'softwares'),where('published','==',true),where('slug','==',slug),limit(1))));
  return result.docs[0] ? decode(result.docs[0]) : null;
}

export async function getPublishedVersions(slug: string): Promise<ReleaseAsset[]> {
  if (!validSlug(slug)) return [];
  const db = getFirestore(getFirebaseApp());
  const result = await deadline(getDocs(query(collection(doc(db,'softwares',slug),'versions'),where('published','==',true),limit(30))));
  return result.docs.flatMap(item => {
    const value: unknown = item.data();
    return isCatalogVersion(value,item.id) && value.published ? [value.release] : [];
  }).sort((a,b)=>b.releaseDate-a.releaseDate);
}
