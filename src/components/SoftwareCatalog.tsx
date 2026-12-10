import { useMemo, useState } from 'react';
import { Search, Download, ExternalLink, SlidersHorizontal, PackageOpen, AlertCircle, LoaderCircle } from 'lucide-react';
import { CATEGORY_IDS, type CatalogCategory } from '../types/catalog';
import { CATEGORY_LABELS, PLATFORM_LABELS, formatSize, normalizeSearch } from '../types/catalogDisplay';
import type { PublicSoftware } from '../services/catalogService';
import { SoftwareIcon } from './SoftwareIcon';
import { CatalogImage } from './CatalogImage';
import { DownloadLink } from './DownloadLink';

type Props = { softwares:PublicSoftware[]; loading:boolean; error:string|null; hasMore:boolean; loadingMore:boolean; pageError:string|null; onRetry:()=>void; onMore:()=>void; onSelectSoftware:(software:PublicSoftware)=>void };
type Sort = 'recent'|'alphabetical'|'updated'|'size';
const button = 'px-4 py-2 text-xs font-semibold text-black bg-white hover:bg-[#C0C0C0] rounded-md transition-colors cursor-pointer disabled:opacity-50';
export function SoftwareCatalog({softwares,loading,error,hasMore,loadingMore,pageError,onRetry,onMore,onSelectSoftware}:Props) {
  const [search,setSearch]=useState('');
  const [category,setCategory]=useState<CatalogCategory|'all'>('all');
  const [sort,setSort]=useState<Sort>('recent');
  const filtered=useMemo(()=>{
    const q=normalizeSearch(search);
    const results=softwares.filter(item=>(category==='all'||item.category===category)&&(!q||normalizeSearch([item.name,item.tagline,item.description,item.features,CATEGORY_LABELS[item.category],item.currentRelease.version].join(' ')).includes(q)));
    return results.sort((a,b)=>sort==='alphabetical'?a.name.localeCompare(b.name,'pt-BR'):sort==='size'?b.currentRelease.sizeBytes-a.currentRelease.sizeBytes:sort==='updated'?b.updatedAt-a.updatedAt:b.currentRelease.releaseDate-a.currentRelease.releaseDate);
  },[softwares,search,category,sort]);
  return <section id="programas" className="pt-8 pb-10 md:pt-10 md:pb-14 relative border-t border-white/[0.06] scroll-mt-20">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-5">
        <div><p className="text-xs font-semibold tracking-widest text-[#777] uppercase mb-1.5">Distribuição oficial · Windows</p><h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">Catálogo de Softwares</h2><p className="text-xs sm:text-sm text-[#C0C0C0] mt-1">Programas gratuitos da GLARICA CORP. Consulte as informações de cada lançamento.</p></div>
        {!loading&&!error&&<div aria-live="polite" className="text-xs font-mono text-[#aaa] bg-[#111] border border-[#242424] px-3 py-1.5 rounded-md self-start md:self-auto">{filtered.length} {filtered.length===1?'programa':'programas'} {hasMore?'exibidos':'disponíveis'}</div>}
      </div>
      <div className="bg-[#111] border border-[#242424] rounded-xl p-4 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          <div className="relative flex-1"><Search className="w-4 h-4 text-[#777] absolute left-3.5 top-1/2 -translate-y-1/2"/><input aria-label="Buscar programa" value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar programa por nome, funcionalidade ou versão..." className="w-full bg-[#080808] border border-[#242424] rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#777] focus:outline-none focus:border-[#C0C0C0]"/></div>
          <label className="flex items-center gap-2 text-xs text-[#aaa]"><SlidersHorizontal className="w-4 h-4"/> Ordenar: <select aria-label="Ordenar programas" value={sort} onChange={e=>setSort(e.target.value as Sort)} className="bg-[#080808] border border-[#242424] text-white rounded-lg px-3 py-2.5"><option value="recent">Mais recentes</option><option value="alphabetical">Ordem alfabética</option><option value="updated">Atualizados recentemente</option><option value="size">Tamanho do arquivo</option></select></label>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto pt-4 mt-4 border-t border-[#1c1c1c] no-scrollbar">
          {(['all',...CATEGORY_IDS] as const).map(id=><button key={id} aria-pressed={category===id} onClick={()=>setCategory(id)} className={'px-3.5 py-1.5 text-xs rounded-md whitespace-nowrap cursor-pointer '+(category===id?'bg-white text-black font-semibold':'text-[#aaa] hover:text-white hover:bg-[#181818]')}>{id==='all'?'Todos':CATEGORY_LABELS[id]}</button>)}
        </div>
      </div>
      {loading?<div role="status" className="p-12 text-center bg-[#111] border border-[#242424] rounded-xl"><LoaderCircle className="w-8 h-8 animate-spin mx-auto mb-3"/>Carregando catálogo...</div>
      :error?<div role="alert" className="p-10 text-center bg-[#111] border border-[#242424] rounded-xl"><AlertCircle className="w-9 h-9 mx-auto mb-3 text-[#aaa]"/><h3 className="font-semibold mb-2">Não foi possível carregar o catálogo</h3><p className="text-sm text-[#aaa] mb-4">Verifique sua conexão e tente novamente.</p><button className={button} onClick={onRetry}>Tentar novamente</button></div>
      :filtered.length===0?<div role="status" className="p-10 text-center bg-[#111] border border-[#242424] rounded-xl max-w-lg mx-auto"><PackageOpen className="w-10 h-10 text-[#888] mx-auto mb-4"/><h3 className="text-base font-semibold mb-2">{softwares.length===0&&!hasMore?'Nenhum programa disponível no momento':'Nenhum programa encontrado'}</h3><p className="text-xs text-[#aaa] leading-relaxed">{softwares.length===0&&!hasMore?'Novos programas serão exibidos aqui quando forem publicados.':'Experimente alterar os filtros ou carregar mais programas.'}</p>{(search||category!=='all')&&<button className={button+' mt-4'} onClick={()=>{setSearch('');setCategory('all');setSort('recent')}}>Restaurar filtros</button>}</div>
      :<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">{filtered.map(item=><article key={item.slug} className="bg-[#111] border border-[#242424] hover:border-[#C0C0C0]/40 rounded-xl overflow-hidden flex flex-col silver-border-glow">
        <button onClick={()=>onSelectSoftware(item)} className="relative w-full text-left bg-[#141414] cursor-pointer" aria-label={'Ver detalhes de '+item.name}>{item.screenshots[0]?<CatalogImage key={item.screenshots[0]} src={item.screenshots[0]} alt={'Interface de '+item.name} className="h-44 w-full object-cover object-top"/>:<div className="h-28 p-5 flex items-center"><SoftwareIcon name={item.icon} className="w-9 h-9 text-[#C0C0C0]"/></div>}<span className="absolute top-3 right-3 bg-[#080808]/90 rounded px-2 py-1 text-[11px] text-[#ccc]">{CATEGORY_LABELS[item.category]}</span></button>
        <div className="p-5 flex-1 flex flex-col"><div className="flex gap-2 justify-between items-start mb-2"><h3 className="font-bold text-lg break-words">{item.name}</h3><span className="text-xs font-mono text-[#aaa]">{item.currentRelease.version}</span></div><p className="text-xs text-[#aaa] line-clamp-3 mb-4">{item.tagline||item.description}</p><div className="text-xs text-[#aaa] mb-5 border-b border-[#242424] pb-4"><p>{PLATFORM_LABELS[item.platform]}</p><p>{formatSize(item.currentRelease.sizeBytes)}</p></div><div className="grid grid-cols-2 gap-2 mt-auto"><button onClick={()=>onSelectSoftware(item)} className="bg-[#181818] border border-[#2c2c2c] rounded-md py-2 text-xs flex justify-center items-center gap-1 cursor-pointer">Saiba mais <ExternalLink className="w-3 h-3"/></button><DownloadLink release={item.currentRelease} className={button+' flex items-center justify-center gap-1'}><Download className="w-4 h-4"/>Download</DownloadLink></div></div>
      </article>)}</div>}
      {hasMore&&!error&&!loading&&<div className="text-center mt-6"><p className="text-xs text-[#aaa] mb-3">Busca e ordenação aplicadas aos programas carregados.</p>{pageError&&<p role="alert" className="text-xs text-red-300 mb-3">Não foi possível carregar mais programas.</p>}<button disabled={loadingMore} className={button} onClick={onMore}>{loadingMore?'Carregando...':'Carregar mais programas'}</button></div>}
    </div>
  </section>;
}
