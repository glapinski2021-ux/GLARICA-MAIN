import React from 'react';
import { Shield, Zap, Terminal, CheckCircle2, Lock, Cpu } from 'lucide-react';

export const AboutSection: React.FC = () => {
  return (
    <section id="sobre" className="py-10 md:py-14 relative border-t border-white/[0.06]">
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
              Nossos programas são compilados especificamente para a arquitetura do Windows, aproveitando aceleração de hardware Direct3D/DirectWrite, threads concorrentes assíncronas e acesso de baixo nível aos subsistemas de I/O e rede.
            </p>
            <p>
              Acreditamos que você é o único proprietário do seu computador. Por essa razão, nenhum de nossos softwares contém telemetria oculta, anúncios, instaladores patrocinados ou processos fantasmas em segundo plano.
            </p>

            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 bg-[#111111] border border-[#242424] rounded-lg">
                <div className="text-2xl font-extrabold text-white font-mono mb-1">0%</div>
                <div className="text-xs text-[#777777]">Telemetria intrusiva ou coleta de dados privados</div>
              </div>
              <div className="p-4 bg-[#111111] border border-[#242424] rounded-lg">
                <div className="text-2xl font-extrabold text-white font-mono mb-1">&lt; 300ms</div>
                <div className="text-xs text-[#777777]">Tempo médio de inicialização a frio</div>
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
                <span><strong>Desempenho Nativo:</strong> Código compilado em C++ e Rust sem runtimes pesados descartáveis.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#C0C0C0] shrink-0 mt-0.5" />
                <span><strong>Desinstalação Limpa:</strong> Sem deixar arquivos órfãos no Registro do Windows ou pastas ocultas no AppData.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#C0C0C0] shrink-0 mt-0.5" />
                <span><strong>Transparência Criptográfica:</strong> Todos os instaladores acompanham soma de verificação SHA-256 pública.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-4 h-4 text-[#C0C0C0] shrink-0 mt-0.5" />
                <span><strong>Compatibilidade Windows 11 & 10:</strong> Suporte completo aos modos de exibição escuro, Fluent Design e telas High-DPI.</span>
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
