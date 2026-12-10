import { useState } from 'react';
import { ImageOff } from 'lucide-react';
export function CatalogImage({src,alt,className=''}:{src:string;alt:string;className?:string}) {
  const [failed,setFailed]=useState(false);
  return failed ? <div className={className+' flex items-center justify-center bg-[#141414] text-[#777]'}><ImageOff aria-label="Imagem indisponível" className="w-7 h-7"/></div>
    : <img src={src} alt={alt} className={className} loading="lazy" decoding="async" onError={()=>setFailed(true)}/>;
}
