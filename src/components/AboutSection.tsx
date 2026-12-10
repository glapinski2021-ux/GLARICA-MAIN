import React from 'react';
import { Shield, Zap, Terminal, CheckCircle2, Lock, Cpu } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="scroll-mt-24 py-10 md:py-14 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#777777] uppercase mb-1.5">
            <span>Engenharia de Software</span>
            <span aria-hidden="true">·</span>
            <span>Manifesto de Qualidade</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">
            Sobre a GLARICA CORP.
          </h2>
          <p className="text-xs sm:text-sm text-[#C0C0C0] leading-relaxed">
            Nascemos com um propósito claro: resgatar o prazer de usar softwares rápidos, limpos e verdadeiramente nativos no sistema operacional Windows.
          </p>
        </div>

        {/* 2-Column Split: Philosophy & Principles */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-10">
          
          <div className="lg:col-span-7 space-y-4 text-xs sm:text-sm text-[#888888] leading-relaxed">
            <p>
              Em uma época em que utilitários simples chegam a consumir centenas de megabytes de memória RAM por serem construídos em navegadores encapsulados, a <strong className="text-white">GLARICA CORP.</strong> adota a filosofia da engenharia rigorosa.
            </p>
            <p>
              O catálogo será composto por programas próprios para Windows, com informações sobre requisitos, versões e formatos de distribuição.
            </p>
            <p>
              Priorizamos transparência sobre o funcionamento de cada programa e a privacidade de quem utiliza o site.
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#111111] border border-[#242424] rounded-lg">
                <div className="text-2xl font-extrabold text-white font-mono mb-1">Livre</div>
                <div className="text-xs text-[#777777]">Acesso ao catálogo sem cadastro</div>
              </div>
              <div className="p-4 bg-[#111111] border border-[#242424] rounded-lg">
                <div className="text-2xl font-extrabold text-white font-mono mb-1">SHA-256</div>
                <div className="text-xs text-[#777777]">Checksum dos arquivos publicados</div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#111111] border border-[#242424] rounded-xl p-6 sm:p-8 silver-border-glow">
            <h3 className="text-base font-bold text-white mb-6 tracking-tight flex items-center gap-2">
              <Shield className="w-5 h-5 text-[#C0C0C0]" />
              <span>Nossos Compromissos Técnicos</span>
            </h3>

            <ul className="space-y-4 text-xs text-[#C0C0C0]">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#C0C0C0] shrink-0 mt-0.5" />
                <span><strong>Desempenho:</strong> Informações específicas para cada programa.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#C0C0C0] shrink-0 mt-0.5" />
                <span><strong>Desinstalação Limpa:</strong> Instruções de instalação e remoção quando aplicáveis.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#C0C0C0] shrink-0 mt-0.5" />
                <span><strong>Transparência Criptográfica:</strong> O catálogo exibirá o checksum SHA-256 de cada arquivo publicado.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#C0C0C0] shrink-0 mt-0.5" />
                <span><strong>Compatibilidade Windows 11 & 10:</strong> A compatibilidade será descrita individualmente.</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Corporate Trust Badge Strip */}
        <div className="p-6 bg-[#0d0d0d] border border-[#1e1e1e] rounded-xl flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <img
              src="/assets/aistudio/01-Logotipo_corporativo_GLARICA_met_lico_86425d15.png"
              alt="GLARICA CORP."
              className="w-12 h-12 object-contain rounded-lg"
            />
            <div>
              <h4 className="text-sm font-bold text-white tracking-wide">GLARICA CORP.</h4>
              <p className="text-xs text-[#777777]">Desenvolvimento e Distribuição de Softwares para Windows</p>
            </div>
          </div>
          <div className="text-xs text-[#888888] font-mono">
            Engenharia Independente · Todos os Direitos Reservados
          </div>
        </div>

      </div>
    </section>
  );
};
