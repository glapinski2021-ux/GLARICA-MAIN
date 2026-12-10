import React, { useState } from 'react';
import { Shield, FileText, X } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAdminPreview?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenAdminPreview }) => {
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
              Plataforma oficial de distribuição de softwares nativos desenvolvidos com foco em alta eficiência, segurança cibernética e estabilidade no Windows.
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
                  <span>Política de Privacidade (Zero Telemetria)</span>
                </button>
              </li>
              {onOpenAdminPreview && <li className="pt-2">
                <button
                  onClick={onOpenAdminPreview}
                  className="text-[11px] font-mono text-[#666666] hover:text-[#C0C0C0] transition-colors cursor-pointer flex items-center gap-1"
                  title="Estrutura arquitetural preparada para cadastro e edição futura de softwares"
                >
                  <span>[ Gerenciamento de Programas · Modo Desenvolvedor ]</span>
                </button>
              </li>}
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Disclaimer */}
        <div className="pt-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-[#555555]">
          <p>
            © {new Date().getFullYear()} GLARICA CORP. Todos os direitos reservados.
          </p>
          <p className="text-center sm:text-right">
            Windows é marca registrada da Microsoft Corporation nos Estados Unidos e em outros países.
          </p>
        </div>

      </div>

      {/* Legal Information Modal */}
      {legalModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111111] border border-[#242424] rounded-xl max-w-2xl w-full p-6 sm:p-8 max-h-[85vh] overflow-y-auto relative shadow-2xl">
            <button
              onClick={() => setLegalModal(null)}
              className="absolute top-4 right-4 p-2 text-[#777777] hover:text-white rounded-lg transition-colors cursor-pointer"
              aria-label="Fechar modal legal"
            >
              <X className="w-5 h-5" />
            </button>

            {legalModal === 'termos' ? (
              <div className="space-y-4 text-xs text-[#888888] leading-relaxed">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Termos de Uso e Licenciamento — GLARICA CORP.
                </h3>
                <p>
                  1. <strong>Concessão de Licença:</strong> A GLARICA CORP. concede a você uma licença não exclusiva para baixar, instalar e utilizar os softwares disponibilizados em nosso catálogo para uso pessoal, técnico e profissional em ambientes Windows compatíveis.
                </p>
                <p>
                  2. <strong>Integridade dos Binários:</strong> É expressamente vedada a redistribuição modificada, descompilação não autorizada com intuito malicioso ou injeção de instaladores secundários que adulterem a assinatura digital e o hash SHA-256 oficial emitido.
                </p>
                <p>
                  3. <strong>Ausência de Garantias Comerciais Implícitas:</strong> Nossos softwares são fornecidos com o mais rigoroso controle de testes técnicos. Recomendamos verificar a compatibilidade e os requisitos mínimos declarados antes de cada implantação.
                </p>
              </div>
            ) : (
              <div className="space-y-4 text-xs text-[#888888] leading-relaxed">
                <h3 className="text-lg font-bold text-white tracking-tight">
                  Política de Privacidade & Zero Telemetria — GLARICA CORP.
                </h3>
                <p>
                  1. <strong>Privacidade Como Princípio:</strong> A GLARICA CORP. não vende, não comercializa e não compartilha informações de usuários com terceiros.
                </p>
                <p>
                  2. <strong>Zero Telemetria Oculta:</strong> Nossos softwares para Windows não transmitem identificadores de hardware (HWID), históricos de digitação ou conteúdos de arquivos pessoais para servidores externos.
                </p>
                <p>
                  3. <strong>Downloads Seguros:</strong> O tráfego de download é protegido por criptografia de ponta a ponta. Registramos exclusivamente métricas agregadas anônimas de downloads para controle de largura de banda e capacidade de servidores.
                </p>
              </div>
            )}

            <div className="mt-6 pt-4 border-t border-[#1f1f1f] flex justify-end">
              <button
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 text-xs font-semibold text-black bg-white hover:bg-[#C0C0C0] rounded-md transition-colors cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}

    </footer>
  );
};
