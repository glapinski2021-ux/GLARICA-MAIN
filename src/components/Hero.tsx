import React from 'react';
import { ArrowDown, Sparkles, Shield, Cpu, Terminal, Layers } from 'lucide-react';

interface HeroProps {
  onExploreClick: () => void;
  onAboutClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreClick, onAboutClick }) => {
  return (
    <section className="relative pt-16 pb-6 md:pt-20 md:pb-8 overflow-hidden bg-[#080808]">
      {/* Banner no topo do Hero com fundo todo preto e estático */}
      <div className="w-full relative py-1 sm:py-2 mb-1.5">
        {/* Logotipo Oficial da GLARICA CORP. com animação de flutuação mantida */}
        <div className="relative z-10 flex items-center justify-center px-4 w-full">
          <img
            src="/assets/aistudio/bannerGcorp_5940e69c.webp"
            alt="GLARICA CORP. Logotipo Oficial"
            className="w-full max-w-[65vw] sm:max-w-sm md:max-w-md lg:max-w-lg h-auto max-h-[135px] sm:max-h-[175px] object-contain animate-float drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] transition-transform duration-500 hover:scale-[1.01]"
          />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto">

          {/* Subtítulo arquitetural unboxed - Compacto */}
          <div className="flex flex-wrap justify-center items-center gap-2 text-[11px] sm:text-xs font-medium tracking-widest text-[#777777] uppercase mb-1.5">
            <span>Softwares para Windows</span>
            <span aria-hidden="true" className="text-[#383838]">·</span>
            <span>Distribuição independente</span>
            <span aria-hidden="true" className="text-[#383838]">·</span>
            <span>Downloads gratuitos</span>
          </div>

          {/* Headline marcante e compacta */}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-2.5 [text-wrap:balance]">
            Software desenvolvido <span className="silver-text">para ir além.</span>
          </h1>

          {/* Descrição curta, compacta e objetiva */}
          <p className="text-xs sm:text-sm text-[#C0C0C0]/90 font-normal leading-relaxed max-w-xl mb-5 [text-wrap:balance]">
            Conheça os softwares desenvolvidos pela <strong className="text-white font-semibold">GLARICA CORP.</strong> Ferramentas criadas para oferecer praticidade, eficiência e novas possibilidades para o seu Windows.
          </p>

          {/* Ações principais compactas */}
          <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto mb-5">
            <button
              onClick={onExploreClick}
              className="w-full sm:w-auto px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-black bg-white hover:bg-[#C0C0C0] active:scale-[0.98] transition-all rounded-md shadow-md shadow-white/5 cursor-pointer flex items-center justify-center gap-2 group whitespace-nowrap"
            >
              <span>Explorar os Programas</span>
              <ArrowDown className="w-3.5 h-3.5 text-black group-hover:translate-y-0.5 transition-transform" />
            </button>
            <button
              onClick={onAboutClick}
              className="w-full sm:w-auto px-6 py-2.5 text-xs font-semibold tracking-wider uppercase text-white bg-[#111111] hover:bg-[#181818] border border-[#242424] hover:border-[#C0C0C0]/40 active:scale-[0.98] transition-all rounded-md cursor-pointer whitespace-nowrap"
            >
              <span>Conhecer a GLARICA</span>
            </button>
          </div>

          {/* Pilares de Engenharia GLARICA CORP. - Versão Compacta e Dinâmica */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full text-left pt-4 border-t border-white/[0.06]">
            <div className="p-3.5 bg-[#111111]/80 border border-[#242424] rounded-lg hover:border-[#C0C0C0]/30 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <Cpu className="w-4 h-4 text-[#C0C0C0] shrink-0" />
                <h3 className="text-xs font-semibold text-white tracking-wide">Programas gratuitos</h3>
              </div>
              <p className="text-[11px] text-[#777777] leading-normal">
                Acesso direto aos programas, sem cadastro para baixar.
              </p>
            </div>

            <div className="p-3.5 bg-[#111111]/80 border border-[#242424] rounded-lg hover:border-[#C0C0C0]/30 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <Shield className="w-4 h-4 text-[#C0C0C0] shrink-0" />
                <h3 className="text-xs font-semibold text-white tracking-wide">Transparência</h3>
              </div>
              <p className="text-[11px] text-[#777777] leading-normal">
                Informações de versão e checksum SHA-256 de cada arquivo.
              </p>
            </div>

            <div className="p-3.5 bg-[#111111]/80 border border-[#242424] rounded-lg hover:border-[#C0C0C0]/30 transition-colors">
              <div className="flex items-center gap-2 mb-1">
                <Layers className="w-4 h-4 text-[#C0C0C0] shrink-0" />
                <h3 className="text-xs font-semibold text-white tracking-wide">Windows 11 & 10</h3>
              </div>
              <p className="text-[11px] text-[#777777] leading-normal">
                Consulte a compatibilidade e os requisitos de cada programa.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
