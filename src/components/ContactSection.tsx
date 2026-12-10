import { Mail, HelpCircle, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { contactEmail } from '../services/contact';
const faqs=[
 {question:'Preciso criar conta para baixar os programas?',answer:'Não. Os programas publicados no catálogo podem ser baixados sem cadastro.'},
 {question:'Os programas funcionam no Windows 10 e 11?',answer:'A compatibilidade será informada na página de cada programa.'},
 {question:'O que fazer se o SmartScreen mostrar um alerta?',answer:'Verifique a origem, o checksum e os avisos do Windows antes de executar. Não ignore alertas de segurança sem investigar.'},
 {question:'Como funcionam as versões e atualizações?',answer:'As versões publicadas, requisitos e históricos estarão disponíveis nas páginas dos programas.'},
 {question:'Como verificar o arquivo baixado?',answer:'Compare o SHA-256 calculado no arquivo com o checksum publicado. Isso ajuda a verificar a integridade, mas não substitui uma análise de segurança.'}
];
export function ContactSection(){
 const [copied,setCopied]=useState<'idle'|'ok'|'error'>('idle');
 return <section id="suporte" className="py-10 md:py-14 relative border-t border-white/[0.06] scroll-mt-24">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
   <div className="max-w-3xl mb-8"><p className="text-xs font-semibold tracking-widest text-[#aaa] uppercase mb-2">Canal direto · Atendimento técnico</p><h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">Contato &amp; Suporte</h2><p className="text-sm text-[#bbb]">Dúvidas, sugestões e informações sobre compatibilidade dos programas.</p></div>
   <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
    <div className="lg:col-span-7 bg-[#111] border border-[#242424] rounded-xl p-6 silver-border-glow space-y-4">
     <Mail className="w-7 h-7 text-[#ccc]"/><h3 className="text-lg font-bold">Fale com a GLARICA</h3>
     {contactEmail?<><p className="text-sm text-[#bbb]">Abra seu aplicativo de e-mail para escrever e enviar uma mensagem. O site não envia mensagens automaticamente.</p><p className="break-all font-mono text-sm">{contactEmail}</p><div className="flex flex-wrap gap-3"><a className="bg-white text-black rounded-md px-4 py-3 text-sm font-semibold" href={'mailto:'+contactEmail+'?subject=GLARICA%20-%20Suporte'}>Abrir e-mail</a><button type="button" className="border border-[#444] rounded-md px-4 py-3 text-sm flex gap-2 items-center" onClick={async()=>{try{await navigator.clipboard.writeText(contactEmail || "");setCopied('ok')}catch{setCopied('error')}}}>{copied==='ok'?<Check className="w-4 h-4"/>:<Copy className="w-4 h-4"/>}Copiar endereço</button></div><p role="status" className="text-xs text-[#aaa]">{copied==='ok'?'Endereço copiado.':copied==='error'?'Não foi possível copiar; selecione o endereço acima.':''}</p></>:<p className="text-sm text-[#bbb]">O canal de contato está em preparação. O endereço de suporte será divulgado aqui quando estiver confirmado.</p>}
     <p className="text-xs text-[#aaa]">Não inclua senhas, chaves de API ou documentos pessoais em mensagens de suporte.</p>
    </div>
    <div className="lg:col-span-5 space-y-3"><h3 className="font-bold flex gap-2 items-center"><HelpCircle className="w-5 h-5"/>Perguntas frequentes</h3>{faqs.map(f=><details key={f.question} className="bg-[#111] border border-[#242424] rounded-lg px-4 py-3"><summary className="cursor-pointer text-sm font-semibold">{f.question}</summary><p className="text-sm text-[#bbb] leading-relaxed mt-3">{f.answer}</p></details>)}</div>
   </div>
  </div>
 </section>
}
