import { isReleaseAsset, type ReleaseAsset } from '../types/catalog.ts';

export const RELEASE_OWNER = 'glapinski2021-ux';
export type ReleaseLocation = { owner: string; repo: string; tag: string; fileName: string };
export type VerifiedAsset = { id: number; downloadCount: number; sha256: string; sizeBytes: number };
type Fetcher = typeof fetch;

export function parseReleaseUrl(url: string): ReleaseLocation {
  const m = /^https:\/\/github\.com\/glapinski2021-ux\/([A-Za-z0-9_.-]+)\/releases\/download\/([A-Za-z0-9_.-]+)\/([A-Za-z0-9_-][A-Za-z0-9._-]*\.(?:exe|msi|zip))$/.exec(url);
  if (!m || m.slice(1).some(x => x === '.' || x === '..')) throw Error('Use uma URL de arquivo versionado do GitHub Releases da GLARICA.');
  return { owner: RELEASE_OWNER, repo: m[1], tag: m[2], fileName: m[3] };
}

function record(x: unknown): Record<string,unknown> | null {
  return typeof x === 'object' && x !== null && !Array.isArray(x) ? x as Record<string,unknown> : null;
}

/** Public read only. No PAT, OAuth token, or file upload. Fail closed on unverifiable metadata. */
export async function verifyReleaseAsset(release: ReleaseAsset, request: Fetcher = fetch): Promise<VerifiedAsset> {
  if (!isReleaseAsset(release)) throw Error('Metadados da versão inválidos.');
  const loc = parseReleaseUrl(release.downloadUrl);
  const prefix = 'https://api.github.com/repos/'+loc.owner+'/'+encodeURIComponent(loc.repo);
  const url = prefix+'/releases/tags/'+encodeURIComponent(loc.tag);
  let response: Response;
  try {
    response = await request(url,{headers:{Accept:'application/vnd.github+json','X-GitHub-Api-Version':'2022-11-28'},signal:AbortSignal.timeout(12000),credentials:'omit',redirect:'error'});
  } catch { throw Error('Não foi possível consultar o GitHub. Tente novamente.'); }
  if(response.status===404)throw Error('Release não encontrada ou repositório privado.');
  if(response.status===403||response.status===429)throw Error('Limite de consultas ou acesso ao GitHub indisponível. Tente mais tarde.');
  if(!response.ok)throw Error('GitHub indisponível (HTTP '+response.status+').');
  const body = record(await response.json());
  if(!body || body.draft !== false || body.tag_name !== loc.tag || !body.published_at || !Array.isArray(body.assets)) throw Error('A release precisa estar publicada e corresponder à tag informada.');
  const matches = body.assets.map(record).filter(a=>a?.name===loc.fileName);
  if(matches.length!==1)throw Error('Arquivo não encontrado na release informada.');
  const a=matches[0]!;
  if(a.state!=='uploaded' || a.browser_download_url!==release.downloadUrl || a.size!==release.sizeBytes)throw Error('O arquivo ou tamanho não corresponde ao cadastro.');
  if(typeof a.digest!=='string'||!/^sha256:[0-9a-f]{64}$/.test(a.digest))throw Error('GitHub não informa SHA-256 deste arquivo. Não é possível validá-lo automaticamente.');
  if(a.digest!=='sha256:'+release.sha256)throw Error('SHA-256 diferente do informado pelo GitHub.');
  if(!Number.isSafeInteger(a.id)||Number(a.id)<=0||!Number.isSafeInteger(a.download_count)||Number(a.download_count)<0)throw Error('Metadados de arquivo incompletos.');
  return {id:Number(a.id),downloadCount:Number(a.download_count),sha256:release.sha256,sizeBytes:release.sizeBytes};
}
