import assert from 'node:assert/strict';
import { isCatalogSoftware, isCatalogVersion, isReleaseAsset, validSlug } from '../src/types/catalog.ts';
const release = { version: 'v1.0.0', downloadUrl: 'https://github.com/glapinski2021-ux/test/releases/download/v1.0.0/Test.exe', fileName:'Test.exe',sizeBytes:1024,sha256:'a'.repeat(64),releaseDate:1760000000000,notes:'test fixture',signatureStatus:'unknown' };
const draft = {slug:'test-app',name:'Test',tagline:'',description:'Test',category:'system-utilities',icon:'Terminal',screenshots:[],platform:'windows-x64',requirements:{minimum:'Windows',recommended:''},features:'',published:false,featured:false,currentRelease:null,createdAt:1760000000000,updatedAt:1760000000000};
const pub={...draft,published:true,currentRelease:release};
const cases = [
  [validSlug('test-app'),true],[validSlug('Test App'),false],
  [isReleaseAsset(release),true],[isReleaseAsset({...release,sha256:'bad'}),false],
  [isReleaseAsset({...release,sizeBytes:2147483648}),false],[isReleaseAsset({...release,fileName:'other.exe'}),false],
  [isReleaseAsset({...release,downloadUrl:'https://evil.example/Test.exe'}),false],
  [isReleaseAsset({...release,signatureStatus:['signed']}),false],
  [isCatalogSoftware(draft,'test-app'),true],[isCatalogSoftware(pub,'test-app'),true],
  [isCatalogSoftware({...draft,published:true}),false],[isCatalogSoftware(pub,'other'),false],
  [isCatalogSoftware({...pub,downloadsCount:9}),false],[isCatalogSoftware({...pub,screenshots:['/assets/../private']}),false],
  [isCatalogSoftware({...pub,updatedAt:1}),false],[isCatalogVersion({published:true,release},'v1.0.0'),true],
  [isCatalogVersion({published:true,release},'v2'),false]
];
for(const [actual,expected] of cases) assert.equal(actual,expected);
console.log('MODEL_TESTS_PASS='+cases.length);
