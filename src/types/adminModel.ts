import { isCatalogSoftware, type CatalogSoftware } from './catalog.ts';

export type Metadata=Omit<CatalogSoftware,'published'|'currentRelease'|'createdAt'|'updatedAt'>;
export function buildDraft(metadata:Metadata,now=Date.now()):CatalogSoftware {
  const draft={...metadata,published:false,currentRelease:null,createdAt:now,updatedAt:now};
  if(!isCatalogSoftware(draft,draft.slug))throw Error('Confira todos os campos obrigatórios, imagens e limites.');
  return draft;
}
