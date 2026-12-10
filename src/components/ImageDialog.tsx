import { useEffect, useRef } from 'react';
import { CatalogImage } from './CatalogImage';
export function ImageDialog({src,onClose}:{src:string;onClose:()=>void}){
 const ref=useRef<HTMLDialogElement>(null);
 useEffect(()=>{
   const dialog=ref.current;if(!dialog)return;
   const previous=document.activeElement as HTMLElement|null;
   dialog.showModal();
   return()=>{if(dialog.open)dialog.close();previous?.focus()};
 },[]);
 return <dialog ref={ref} aria-label="Visualizar imagem" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} className="fixed inset-0 m-auto max-w-[calc(100%-2rem)] max-h-[90dvh] rounded-xl bg-[#111] text-white p-4 backdrop:bg-black/90 border border-[#333]">
   <div className="flex flex-col items-center gap-3">
     <button autoFocus type="button" className="text-sm underline p-2" onClick={onClose}>Fechar imagem</button>
     <CatalogImage key={src} src={src} alt="Captura ampliada" className="max-w-full max-h-[75dvh] object-contain"/>
   </div>
 </dialog>
}
