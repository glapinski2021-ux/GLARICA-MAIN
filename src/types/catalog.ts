export const CATEGORY_IDS = ['security-network', 'automation-productivity', 'system-utilities', 'multimedia-audio', 'developer-tools'] as const;
export const PLATFORM_IDS = ['windows-x64', 'windows-arm64', 'windows-x86', 'windows-multi'] as const;
export type CatalogCategory = typeof CATEGORY_IDS[number];
export type CatalogPlatform = typeof PLATFORM_IDS[number];
export type SignatureStatus = 'unknown' | 'unsigned' | 'signed';

export interface ReleaseAsset {
  version: string;
  downloadUrl: string;
  fileName: string;
  sizeBytes: number;
  sha256: string;
  releaseDate: number; // UTC milliseconds since Unix epoch
  notes: string;
  signatureStatus: SignatureStatus;
}

export interface CatalogSoftware {
  slug: string; // Firestore document ID, immutable
  name: string;
  tagline: string;
  description: string;
  category: CatalogCategory;
  icon: string;
  screenshots: string[];
  platform: CatalogPlatform;
  requirements: { minimum: string; recommended: string };
  features: string;
  published: boolean;
  featured: boolean;
  currentRelease: ReleaseAsset | null;
  createdAt: number;
  updatedAt: number;
}

export interface CatalogVersion {
  published: boolean;
  release: ReleaseAsset;
}

const isObject = (x: unknown): x is Record<string, unknown> =>
  typeof x === 'object' && x !== null && !Array.isArray(x);
const exact = (x: Record<string, unknown>, keys: string[]) =>
  Object.keys(x).length === keys.length && keys.every(k => Object.hasOwn(x, k));
const text = (x: unknown, min: number, max: number): x is string =>
  typeof x === 'string' && x.length >= min && x.length <= max;
const positiveInt = (x: unknown): x is number => Number.isSafeInteger(x) && Number(x) > 0;
const image = (x: unknown): x is string => text(x, 1, 500)
  && /^\/assets\/[A-Za-z0-9_./-]+$/.test(x) && !x.includes('..') && !x.includes('//');
export const validSlug = (x: unknown): x is string =>
  text(x, 1, 80) && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(x);

export function isReleaseAsset(x: unknown): x is ReleaseAsset {
  if (!isObject(x) || !exact(x, ['version','downloadUrl','fileName','sizeBytes','sha256','releaseDate','notes','signatureStatus'])) return false;
  return text(x.version,1,64) && /^[A-Za-z0-9][A-Za-z0-9._-]*$/.test(x.version)
    && text(x.downloadUrl,1,500) && /^https:\/\/github\.com\/glapinski2021-ux\/[A-Za-z0-9_.-]+\/releases\/download\/[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(x.downloadUrl)
    && text(x.fileName,1,180) && /^[A-Za-z0-9_-][A-Za-z0-9._-]*\.(exe|msi|zip)$/.test(x.fileName)
    && x.downloadUrl.endsWith('/' + x.fileName)
    && positiveInt(x.sizeBytes) && x.sizeBytes < 2147483648
    && typeof x.sha256 === 'string' && /^[0-9a-f]{64}$/.test(x.sha256)
    && positiveInt(x.releaseDate) && text(x.notes,0,10000)
    && typeof x.signatureStatus === 'string' && ['unknown','unsigned','signed'].includes(x.signatureStatus);
}

export function isCatalogSoftware(x: unknown, id?: string): x is CatalogSoftware {
  if (!isObject(x) || !exact(x,['slug','name','tagline','description','category','icon','screenshots','platform','requirements','features','published','featured','currentRelease','createdAt','updatedAt'])) return false;
  return validSlug(x.slug) && (id === undefined || id === x.slug)
    && text(x.name,1,120) && text(x.tagline,0,200) && text(x.description,1,20000)
    && CATEGORY_IDS.includes(x.category as CatalogCategory) && PLATFORM_IDS.includes(x.platform as CatalogPlatform)
    && text(x.icon,1,500) && (/^[A-Za-z][A-Za-z0-9]*$/.test(x.icon) || image(x.icon))
    && Array.isArray(x.screenshots) && x.screenshots.length <= 6 && x.screenshots.every(image)
    && isObject(x.requirements) && exact(x.requirements,['minimum','recommended'])
    && text(x.requirements.minimum,1,2000) && text(x.requirements.recommended,0,2000)
    && text(x.features,0,10000) && typeof x.published === 'boolean' && typeof x.featured === 'boolean'
    && (x.currentRelease === null || isReleaseAsset(x.currentRelease))
    && (!x.published || x.currentRelease !== null)
    && positiveInt(x.createdAt) && positiveInt(x.updatedAt) && x.updatedAt >= x.createdAt;
}

export function isCatalogVersion(x: unknown, id: string): x is CatalogVersion {
  return isObject(x) && exact(x,['published','release']) && typeof x.published === 'boolean'
    && isReleaseAsset(x.release) && x.release.version === id;
}
