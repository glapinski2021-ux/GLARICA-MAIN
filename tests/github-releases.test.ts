import assert from 'node:assert/strict';
import { parseReleaseUrl, verifyReleaseAsset } from '../src/services/githubReleases.ts';
import type { ReleaseAsset } from '../src/types/catalog.ts';
const r:ReleaseAsset={version:'v1.0.0',downloadUrl:'https://github.com/glapinski2021-ux/fixture/releases/download/v1.0.0/Fixture.zip',fileName:'Fixture.zip',sizeBytes:1024,sha256:'a'.repeat(64),releaseDate:1760000000000,notes:'in-memory test',signatureStatus:'unknown'};
const asset={id:42,name:r.fileName,state:'uploaded',browser_download_url:r.downloadUrl,size:r.sizeBytes,digest:'sha256:'+r.sha256,download_count:0};
const body={draft:false,tag_name:'v1.0.0',published_at:'2026-01-01T00:00:00Z',assets:[asset]};
let n=0;
const mock=(b:unknown,status=200):typeof fetch=>async()=>new Response(JSON.stringify(b),{status,headers:{'Content-Type':'application/json'}});
assert.deepEqual(parseReleaseUrl(r.downloadUrl),{owner:'glapinski2021-ux',repo:'fixture',tag:'v1.0.0',fileName:'Fixture.zip'});n++;
for(const url of ['http://github.com/glapinski2021-ux/fixture/releases/download/v1.0.0/Fixture.zip','https://github.com/other/fixture/releases/download/v1.0.0/Fixture.zip','https://github.com/glapinski2021-ux/fixture/releases/latest/download/Fixture.zip','https://github.com/glapinski2021-ux/../releases/download/v1.0.0/Fixture.zip',r.downloadUrl+'?x=1']){assert.throws(()=>parseReleaseUrl(url));n++}
assert.deepEqual(await verifyReleaseAsset(r,mock(body)),{id:42,downloadCount:0,sha256:r.sha256,sizeBytes:1024});n++;
for(const [b,status] of [[{},404],[{},403],[{},429],[{},500],[{...body,draft:true},200],[{...body,tag_name:'other'},200],[{...body,assets:[]},200],[{...body,assets:[{...asset,digest:null}]},200],[{...body,assets:[{...asset,digest:'sha256:'+'b'.repeat(64)}]},200],[{...body,assets:[{...asset,size:2}]},200],[{...body,assets:[{...asset,state:'new'}]},200],[{...body,assets:[{...asset,browser_download_url:'https://example.com/Fixture.zip'}]},200],[{...body,assets:[{...asset,download_count:-1}]},200]] as const){await assert.rejects(()=>verifyReleaseAsset(r,mock(b,status)));n++}
await assert.rejects(()=>verifyReleaseAsset({...r,sha256:'wrong'},mock(body)));n++;
await assert.rejects(()=>verifyReleaseAsset(r,async()=>{throw Error('offline')}));n++;
console.log('GITHUB_RELEASE_TESTS_PASS='+n);
