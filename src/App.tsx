import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { getCatalog, getNextCatalogPage, getPublishedSoftware, type CatalogPage, type PublicSoftware } from './services/catalogService';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SoftwareCatalog } from './components/SoftwareCatalog';
import { SoftwareDetail } from './components/SoftwareDetail';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

const AdminPanel=lazy(()=>import('./components/AdminPanel').then(m=>({default:m.AdminPanel})));
const getHash=()=>window.location.hash.replace(/^#/,'');
const getSlug=(hash:string)=>/^(?:programa|software)\//.test(hash)?hash.split('/').slice(1).join('/'):null;

export default function App(){
  const [hash,setHash]=useState(getHash);
  const [items,setItems]=useState<PublicSoftware[]>([]);
  const [page,setPage]=useState<CatalogPage|null>(null);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState<string|null>(null);
  const [loadingMore,setLoadingMore]=useState(false);
  const [pageError,setPageError]=useState<string|null>(null);
  const [detail,setDetail]=useState<PublicSoftware|null>(null);
  const [detailState,setDetailState]=useState<'loading'|'ready'|'missing'|'error'>('loading');
  const [detailRetry,setDetailRetry]=useState(0);
  const slug=getSlug(hash);
  const admin=hash==='admin';
  useEffect(()=>{document.title=admin?'Painel administrativo | GLARICA':slug!==null&&detail?.slug===slug?detail.name+' | GLARICA':'GLARICA CORP. — Softwares para Windows';const robots=document.querySelector('meta[name=robots]');robots?.setAttribute('content',admin?'noindex, nofollow':'index, follow')},[admin,slug,detail]);

  const load=useCallback(async(force=false)=>{
    setLoading(true);setError(null);setPageError(null);
    try{const p=await getCatalog(force);setItems(p.items);setPage(p)}
    catch{setError('catalog-unavailable')}
    finally{setLoading(false)}
  },[]);
  useEffect(()=>{if(!admin&&slug===null)void load(true)},[load,admin,slug]);
  useEffect(()=>{const update=()=>setHash(getHash());window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[]);
  useEffect(()=>{
    if(slug===null)return;
    let active=true;setDetail(null);setDetailState('loading');window.scrollTo(0,0);
    const found=items.find(x=>x.slug===slug);
    if(found){setDetail(found);setDetailState('ready');return}
    getPublishedSoftware(slug).then(result=>{if(active){setDetail(result);setDetailState(result?'ready':'missing')}}).catch(()=>{if(active)setDetailState('error')});
    return()=>{active=false};
  },[slug,detailRetry,items]);
  useEffect(()=>{if(admin){window.scrollTo(0,0);return}if(slug===null){const id=hash||'inicio';requestAnimationFrame(()=>{if(id==='inicio')window.scrollTo({top:0,behavior:'smooth'});else document.getElementById(id)?.scrollIntoView({behavior:'smooth'})})}},[hash,slug,admin]);

  function navigate(section:string){const next=section==='inicio'?'':section;if(hash===next){if(!next)window.scrollTo({top:0,behavior:'smooth'});else document.getElementById(next)?.scrollIntoView({behavior:'smooth'});}else window.location.hash=next}
  async function more(){if(!page||loadingMore)return;setLoadingMore(true);setPageError(null);try{const next=await getNextCatalogPage(page);setPage(next);setItems(prev=>Array.from(new Map([...prev,...next.items].map(x=>[x.slug,x])).values()))}catch{setPageError('page-unavailable')}finally{setLoadingMore(false)}}
  return <div className="min-h-screen bg-[#080808] text-white flex flex-col font-sans relative">
    <div className="fixed inset-0 bg-tech-grid opacity-30 pointer-events-none z-0" aria-hidden="true"/>
    <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-gradient-to-b from-white/[0.035] via-[#C0C0C0]/[0.015] to-transparent blur-3xl pointer-events-none z-0" aria-hidden="true"/>
    <a href="#conteudo-principal" onClick={e=>{e.preventDefault();document.getElementById("conteudo-principal")?.focus()}} className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:bg-white focus:text-black focus:p-3">Ir ao conteúdo principal</a>
    <Navbar onNavigate={navigate} currentSection={slug!==null?'programas':hash||'inicio'}/>
    <main id="conteudo-principal" tabIndex={-1} className={`flex-1 relative z-10 ${admin||slug!==null?'pt-24':''}`}>
      {admin?<Suspense fallback={<p role="status" className="p-12 text-center">Carregando painel...</p>}><AdminPanel onBack={()=>navigate('inicio')}/></Suspense>:slug!==null?(detailState==='ready'&&detail&&detail.slug===slug?<SoftwareDetail key={detail.slug} software={detail} onBack={()=>navigate('programas')}/>:<section className="max-w-2xl mx-auto p-8 py-24 text-center"><h1 role="status" className="text-xl font-bold mb-4">{detailState==='error'?'Não foi possível carregar o programa':detailState==='missing'?'Programa não encontrado':'Carregando programa...'}</h1>{detailState==='error'&&<button className="underline mr-4" onClick={()=>setDetailRetry(x=>x+1)}>Tentar novamente</button>}<button onClick={()=>navigate('programas')} className="underline text-sm">Voltar ao catálogo</button></section>):<>
        <Hero onExploreClick={()=>navigate('programas')} onAboutClick={()=>navigate('sobre')}/>
        <SoftwareCatalog softwares={items} loading={loading} error={error} hasMore={page?.hasMore??false} loadingMore={loadingMore} pageError={pageError} onRetry={()=>void load(true)} onMore={()=>void more()} onSelectSoftware={sw=>{window.location.hash='programa/'+sw.slug}}/>
        <AboutSection/><ContactSection/>
      </>}
    </main><Footer onNavigate={navigate} onOpenAdmin={()=>navigate('admin')}/>
  </div>
}
