import { useState } from 'react';
import { getDownloadMetric, type DownloadMetric as Metric } from '../services/downloadService';
import type { ReleaseAsset } from '../types/catalog';

function MetricView({release}:{release:ReleaseAsset}){
  const [value,setValue]=useState<Metric|null>(null);
  const [state,setState]=useState<'idle'|'loading'|'available'|'unavailable'>('idle');
  async function check(){
    if(state==='loading')return;
    setState('loading');
    const result=await getDownloadMetric(release);
    setValue(result);setState(result?'available':'unavailable');
  }
  return <div className="border-t border-[#242424] pt-3 space-y-2 text-xs text-[#aaa]">
    {state==='available'&&value&&<div role="status"><p className="text-white font-semibold">{value.count.toLocaleString('pt-BR')} {value.count===1?'download':'downloads'} deste arquivo</p><p className="mt-1">Contagem do GitHub, consultada às {new Date(value.checkedAt).toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit'})}. Não representa usuários únicos.</p></div>}
    {state==='unavailable'&&<p role="status">Contagem indisponível no momento. Nenhum valor estimado será exibido.</p>}
    <button type="button" disabled={state==='loading'} className="underline underline-offset-4 cursor-pointer disabled:opacity-50" onClick={()=>void check()}>{state==='loading'?'Consultando GitHub...':state==='idle'?'Consultar número de downloads':'Atualizar contagem'}</button>
  </div>;
}
export function DownloadMetric({release}:{release:ReleaseAsset}){
  return <MetricView key={JSON.stringify([release.downloadUrl,release.sha256,release.sizeBytes])} release={release}/>;
}
