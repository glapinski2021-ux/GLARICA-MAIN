import React, { useState } from 'react';
import { Shield, FileText } from 'lucide-react';
import { LegalDialog } from './LegalDialog';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdmin }) => {
  const [legalModal, setLegalModal] = useState<'termos' | 'privacidade' | null>(null);

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#050505]/70 backdrop-blur-sm text-[#777777] text-xs pt-10 pb-8 md:pt-12 md:pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-[#141414]">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/01-Logotipo_corporativo_GLARICA_met_lico_86425d15.png"
                alt="GLARICA CORP."
                className="w-10 h-10 object-contain rounded-lg"
              />
              <div>
                <span className="font-extrabold tracking-widest text-base text-white block">
                  GLARICA CORP.
                </span>
                <span className="text-[10px] tracking-[0.25em] text-[#777777] uppercase">
                  Engenharia de Software para Windows
                </span>
              </div>
            </div>
            <p className="text-xs text-[#888888] leading-relaxed max-w-sm">
              Portal de distribuição de programas próprios para Windows.
            </p>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Navegação</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => onNavigate('inicio')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Página Inicial
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('programas')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Catálogo de Softwares
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('sobre')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Manifesto & Sobre Nós
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('suporte')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Suporte & Contato
                </button>
              </li>
            </ul>
          </div>

          {/* Legal and Architectural Preparedness */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">Segurança & Legal</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setLegalModal('termos')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <FileText className="w-3.5 h-3.5 text-[#C0C0C0]" />
                  <span>Termos de Uso e Licença de Software</span>
                </button>
              </li>
              <li>
                <button
                  onClick={() => setLegalModal('privacidade')}
                  className="hover:text-white transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <Shield className="w-3.5 h-3.5 text-[#C0C0C0]" />
                  <span>Política de Privacidade</span>
                </button>
              </li>
              {onOpenAdmin && <li className="pt-2">
                <button
                  onClick={onOpenAdmin}
                  className="text-[11px] font-mono text-[#aaa] hover:text-[#C0C0C0] transition-colors cursor-pointer flex items-center gap-1"
                  title="Acesso exclusivo do administrador"
                >
                  <span>Área administrativa</span>
                </button>
              </li>}
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#888888]">
          <p>
            © {new Date().getFullYear()} GLARICA CORP. Todos os direitos reservados.
          </p>
          <p className="text-center sm:text-right">
            Windows é marca registrada da Microsoft Corporation nos Estados Unidos e em outros países.
          </p>
        </div>

      </div>

      {legalModal && <LegalDialog kind={legalModal} onClose={()=>setLegalModal(null)}/>}
    </footer>
  );
};
