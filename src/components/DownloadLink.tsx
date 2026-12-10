import type { ReactNode } from 'react';
import { safeDownloadUrl } from '../services/downloadService';
import type { ReleaseAsset } from '../types/catalog';

export function DownloadLink({release,className,children}:{release:ReleaseAsset;className:string;children:ReactNode}){
  const url=safeDownloadUrl(release);
  return url
    ? <a href={url} rel="noopener noreferrer" className={className}>{children}</a>
    : <span role="status" className="text-sm text-[#aaa]">Download indisponível</span>;
}
