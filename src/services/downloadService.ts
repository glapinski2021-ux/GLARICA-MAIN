import { isReleaseAsset, type ReleaseAsset } from '../types/catalog.ts';
import { parseReleaseUrl, verifyReleaseAsset, type VerifiedAsset } from './githubReleases.ts';

export function safeDownloadUrl(release: unknown): string | null {
  if (!isReleaseAsset(release)) return null;
  try {
    const location = parseReleaseUrl(release.downloadUrl);
    const canonical = 'https://github.com/'+location.owner+'/'+location.repo+'/releases/download/'+location.tag+'/'+location.fileName;
    if (canonical !== release.downloadUrl || new URL(canonical).href !== canonical) return null;
    return canonical;
  } catch { return null; }
}
export type DownloadMetric = { count: number; checkedAt: number };
type CacheEntry = { value: DownloadMetric | null; expires: number };
type Verify = (release: ReleaseAsset) => Promise<VerifiedAsset>;

export function createDownloadMetrics(verify: Verify = verifyReleaseAsset, now = Date.now) {
  const cache = new Map<string,CacheEntry>();
  const pending = new Map<string,Promise<DownloadMetric|null>>();
  const TTL = 5*60_000, RETRY = 60_000, MAX = 100;
  function remember(key:string,entry:CacheEntry){
    cache.delete(key);cache.set(key,entry);
    while(cache.size>MAX)cache.delete(cache.keys().next().value!);
  }
  function get(release:ReleaseAsset):Promise<DownloadMetric|null>{
    const url=safeDownloadUrl(release);
    if(!url)return Promise.resolve(null);
    const key=JSON.stringify([url,release.sha256,release.sizeBytes]);
    const old=cache.get(key);
    if(old&&old.expires>now()){remember(key,old);return Promise.resolve(old.value)}
    const existing=pending.get(key);if(existing)return existing;
    if(pending.size>=MAX)return Promise.resolve(null);
    const work=Promise.resolve().then(()=>verify(release)).then(result=>{
      if(result.sha256!==release.sha256||result.sizeBytes!==release.sizeBytes||!Number.isSafeInteger(result.downloadCount)||result.downloadCount<0)throw Error('Invalid metric');
      const value={count:result.downloadCount,checkedAt:now()};remember(key,{value,expires:now()+TTL});return value;
    }).catch(()=>{remember(key,{value:null,expires:now()+RETRY});return null}).finally(()=>pending.delete(key));
    pending.set(key,work);return work;
  }
  return {get};
}
const metrics = createDownloadMetrics();
export const getDownloadMetric = metrics.get;
