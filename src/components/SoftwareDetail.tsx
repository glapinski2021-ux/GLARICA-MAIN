import React, { useState } from 'react';
import {
  ArrowLeft,
  Download,
  Copy,
  Check,
  ShieldCheck,
  Calendar,
  Layers,
  HardDrive,
  FileCode2,
  Maximize2,
  X,
  Share2
} from 'lucide-react';
import { Software } from '../types/software';
import { SoftwareIcon } from './SoftwareIcon';

interface SoftwareDetailProps {
  software: Software;
  onBack: () => void;
  onDownload: (software: Software) => void;
}

export const SoftwareDetail: React.FC<SoftwareDetailProps> = ({
  software,
  onBack,
  onDownload
}) => {
  const [copiedHash, setCopiedHash] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState<'recursos' | 'requisitos' | 'changelog' | 'seguranca'>('recursos');
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);

  const handleCopyHash = () => {
    navigator.clipboard.writeText(software.sha256);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  const handleShareLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div className="min-h-screen text-white pt-24 pb-24 relative z-10">
      
      {/* Lightbox Modal for Screenshots */}
      {lightboxImage && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4">
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 p-2 text-white/70 hover:text-white bg-[#181818] rounded-full border border-[#333333] transition-colors cursor-pointer"
            aria-label="Fechar visualização da captura de tela"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="max-w-6xl max-h-[85vh] w-full flex flex-col items-center">
            <img
              src={lightboxImage}
              alt="Visualização ampliada da interface"
              referrerPolicy="no-referrer"
              className="max-h-[80vh] w-auto max-w-full rounded-lg border border-[#242424] shadow-2xl object-contain"
            />
            <p className="text-xs text-[#888888] mt-3">
              Captura de tela oficial em alta definição — GLARICA CORP.
            </p>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb & Back */}
        <div className="flex items-center justify-between py-6 border-b border-[#1a1a1a] mb-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#888888] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Voltar ao Catálogo de Softwares</span>
          </button>

          <button
            onClick={handleShareLink}
            className="inline-flex items-center gap-1.5 text-xs text-[#888888] hover:text-white bg-[#141414] hover:bg-[#1f1f1f] border border-[#242424] px-3 py-1.5 rounded-md transition-colors cursor-pointer"
            title="Copiar link direto para este programa"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-white" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedLink ? 'Link Copiado!' : 'Compartilhar Programa'}</span>
          </button>
        </div>

        {/* Software Identity Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-3">
            <div className="p-3.5 bg-[#141414] border border-[#282828] rounded-xl text-white shadow-md">
              <SoftwareIcon name={software.icon} className="w-8 h-8 text-[#C0C0C0]" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-[#888888]">
                <span>{software.category}</span>
                <span aria-hidden="true">·</span>
                <span>v{software.version}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#C0C0C0]">{software.windowsCompatibility}</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-1">
                {software.name}
              </h1>
            </div>
          </div>
          <p className="text-base sm:text-lg text-[#C0C0C0] font-medium leading-relaxed max-w-3xl">
            {software.tagline}
          </p>
        </div>

        {/* Screenshots Gallery + Instalador Oficial Card lado a lado e na mesma altura */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 mb-10 items-stretch">
          
          {/* Left Column: Screenshots Gallery (or Sobre o Software if no screenshots) */}
          <div className="lg:col-span-8 flex flex-col">
            {software.screenshots && software.screenshots.length > 0 ? (
              <div className="flex flex-col h-full">
                <h2 className="text-base sm:text-lg font-bold text-white mb-3 flex items-center justify-between shrink-0">
                  <span>Capturas de Tela da Interface</span>
                  <span className="text-xs font-normal text-[#777777]">Clique na imagem para expandir</span>
                </h2>
                <div className={`grid gap-4 flex-1 ${software.screenshots.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2'}`}>
                  {software.screenshots.map((shot, idx) => (
                    <div
                      key={idx}
                      onClick={() => setLightboxImage(shot)}
                      className="group relative rounded-xl overflow-hidden border border-[#242424] bg-[#111111] cursor-pointer shadow-xl transition-all duration-300 hover:border-[#C0C0C0]/50 h-full min-h-[260px]"
                    >
                      <img
                        src={shot}
                        alt={`Interface ${software.name} - Captura ${idx + 1}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        <span className="px-3 py-1.5 bg-black/80 backdrop-blur-md rounded-md text-xs font-medium text-white flex items-center gap-1.5 border border-white/20">
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>Visualizar em Alta Definição</span>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col justify-between h-full bg-[#111111]/60 border border-[#222222] rounded-xl p-6">
                <div>
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-[#777777] mb-3">
                    Sobre o Software
                  </h3>
                  <p className="text-sm text-[#888888] leading-relaxed mb-6">
                    {software.longDescription}
                  </p>
                </div>

                {/* Quick Developer info unboxed */}
                <div className="flex flex-wrap items-center gap-6 text-xs text-[#777777] pt-4 border-t border-[#1f1f1f]">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-[#C0C0C0]" />
                    <span>{software.developer.signatureStatus}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#C0C0C0]" />
                    <span>Última atualização: {software.updatedAt}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#C0C0C0]" />
                    <span>Desenvolvedor: {software.developer.organization}</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Download Card com "Instalador Oficial" alinhado ao lado */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="bg-[#111111] border border-[#282828] rounded-xl p-6 shadow-2xl shadow-black relative silver-border-glow h-full flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#1f1f1f]">
                  <span className="text-xs uppercase tracking-wider font-semibold text-[#888888]">
                    Instalador Oficial
                  </span>
                  <span className="text-xs font-mono text-[#C0C0C0] bg-[#1a1a1a] px-2 py-0.5 rounded border border-[#2a2a2a]">
                    x64 Nativo
                  </span>
                </div>

                {/* Primary Download Button */}
                <button
                  onClick={() => onDownload(software)}
                  className="w-full py-4 px-6 text-sm font-bold tracking-wider uppercase text-black bg-white hover:bg-[#C0C0C0] active:scale-[0.98] transition-all rounded-lg shadow-lg shadow-white/5 flex items-center justify-center gap-3 cursor-pointer mb-5"
                >
                  <Download className="w-5 h-5 text-black" />
                  <span>Baixar para Windows</span>
                </button>

                {/* Technical Download Specs */}
                <div className="space-y-2.5 text-xs text-[#888888] pb-5 border-b border-[#1f1f1f]">
                  <div className="flex items-center justify-between">
                    <span>Arquivo:</span>
                    <span className="font-mono text-white text-[11px] truncate max-w-[190px]" title={software.downloadFileName}>
                      {software.downloadFileName}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Versão:</span>
                    <span className="font-mono text-white">{software.version}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Tamanho:</span>
                    <span className="font-mono text-white">{software.fileSize}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Tipo:</span>
                    <span className="text-white text-[11px]">{software.fileType}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Compatibilidade:</span>
                    <span className="text-white">Windows 11 / 10 64-bit</span>
                  </div>
                </div>
              </div>

              <div>
                {/* SHA-256 Checksum block */}
                <div className="pt-4">
                  <div className="flex items-center justify-between text-[11px] text-[#777777] mb-1.5">
                    <span className="font-mono uppercase">Checksum SHA-256:</span>
                    <button
                      onClick={handleCopyHash}
                      className="flex items-center gap-1 text-[11px] text-[#C0C0C0] hover:text-white transition-colors cursor-pointer"
                    >
                      {copiedHash ? (
                        <>
                          <Check className="w-3 h-3 text-white" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copiar Hash</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="bg-[#080808] border border-[#222222] rounded p-2 text-[10px] font-mono text-[#888888] break-all select-all">
                    {software.sha256}
                  </div>
                </div>

                <div className="mt-4 pt-3 text-[11px] text-[#666666] text-center leading-normal">
                  Verificado contra malwares. Sem instaladores de terceiros ou adware.
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Sobre o Software (exibido abaixo quando houver capturas de tela acima) */}
        {software.screenshots && software.screenshots.length > 0 && (
          <div className="mb-10 bg-[#111111]/60 border border-[#222222] rounded-xl p-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[#777777] mb-2.5">
              Sobre o Software
            </h3>
            <p className="text-sm text-[#888888] leading-relaxed mb-5">
              {software.longDescription}
            </p>

            {/* Quick Developer info unboxed */}
            <div className="flex flex-wrap items-center gap-6 text-xs text-[#777777] pt-4 border-t border-[#1f1f1f]">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#C0C0C0]" />
                <span>{software.developer.signatureStatus}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#C0C0C0]" />
                <span>Última atualização: {software.updatedAt}</span>
              </div>
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#C0C0C0]" />
                <span>Desenvolvedor: {software.developer.organization}</span>
              </div>
            </div>
          </div>
        )}

        {/* Tab Navigation for In-Depth Details */}
        <div className="border-b border-[#242424] mb-8">
          <div className="flex items-center gap-8 text-sm">
            <button
              onClick={() => setActiveTab('recursos')}
              className={`pb-3 font-semibold transition-colors cursor-pointer relative ${
                activeTab === 'recursos' ? 'text-white' : 'text-[#777777] hover:text-white'
              }`}
            >
              Principais Recursos
              {activeTab === 'recursos' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('requisitos')}
              className={`pb-3 font-semibold transition-colors cursor-pointer relative ${
                activeTab === 'requisitos' ? 'text-white' : 'text-[#777777] hover:text-white'
              }`}
            >
              Requisitos de Sistema
              {activeTab === 'requisitos' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('changelog')}
              className={`pb-3 font-semibold transition-colors cursor-pointer relative ${
                activeTab === 'changelog' ? 'text-white' : 'text-[#777777] hover:text-white'
              }`}
            >
              Histórico de Versões
              {activeTab === 'changelog' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white rounded-full" />
              )}
            </button>
            <button
              onClick={() => setActiveTab('seguranca')}
              className={`pb-3 font-semibold transition-colors cursor-pointer relative ${
                activeTab === 'seguranca' ? 'text-white' : 'text-[#777777] hover:text-white'
              }`}
            >
              Instalação & Segurança
              {activeTab === 'seguranca' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-white rounded-full" />
              )}
            </button>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-[#111111] border border-[#242424] rounded-xl p-6 sm:p-8">
          
          {/* Tab 1: Features */}
          {activeTab === 'recursos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {software.features.map((feat, index) => (
                <div key={index} className="p-5 bg-[#0e0e0e] border border-[#222222] rounded-lg">
                  <h3 className="text-base font-semibold text-white mb-2 tracking-tight">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-[#888888] leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          )}

          {/* Tab 2: System Requirements */}
          {activeTab === 'requisitos' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Minimum */}
              <div className="border border-[#222222] bg-[#0e0e0e] rounded-lg p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-[#C0C0C0] mb-4 pb-2 border-b border-[#222222]">
                  Requisitos Mínimos
                </h3>
                <dl className="space-y-3 text-xs">
                  <div>
                    <dt className="text-[#666666] mb-0.5">Sistema Operacional</dt>
                    <dd className="font-medium text-white">{software.systemRequirements.minimum.os}</dd>
                  </div>
                  <div>
                    <dt className="text-[#666666] mb-0.5">Processador</dt>
                    <dd className="font-medium text-white">{software.systemRequirements.minimum.processor}</dd>
                  </div>
                  <div>
                    <dt className="text-[#666666] mb-0.5">Memória RAM</dt>
                    <dd className="font-medium text-white">{software.systemRequirements.minimum.ram}</dd>
                  </div>
                  <div>
                    <dt className="text-[#666666] mb-0.5">Espaço em Disco</dt>
                    <dd className="font-medium text-white">{software.systemRequirements.minimum.storage}</dd>
                  </div>
                  <div>
                    <dt className="text-[#666666] mb-0.5">Arquitetura</dt>
                    <dd className="font-medium text-white">{software.systemRequirements.minimum.architecture}</dd>
                  </div>
                  {software.systemRequirements.minimum.additional && (
                    <div>
                      <dt className="text-[#666666] mb-0.5">Observações Adicionais</dt>
                      <dd className="text-[#888888]">{software.systemRequirements.minimum.additional}</dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Recommended */}
              <div className="border border-[#222222] bg-[#0e0e0e] rounded-lg p-6">
                <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4 pb-2 border-b border-[#222222]">
                  Requisitos Recomendados
                </h3>
                <dl className="space-y-3 text-xs">
                  <div>
                    <dt className="text-[#666666] mb-0.5">Sistema Operacional</dt>
                    <dd className="font-medium text-white">{software.systemRequirements.recommended.os}</dd>
                  </div>
                  <div>
                    <dt className="text-[#666666] mb-0.5">Processador</dt>
                    <dd className="font-medium text-white">{software.systemRequirements.recommended.processor}</dd>
                  </div>
                  <div>
                    <dt className="text-[#666666] mb-0.5">Memória RAM</dt>
                    <dd className="font-medium text-white">{software.systemRequirements.recommended.ram}</dd>
                  </div>
                  <div>
                    <dt className="text-[#666666] mb-0.5">Espaço em Disco</dt>
                    <dd className="font-medium text-white">{software.systemRequirements.recommended.storage}</dd>
                  </div>
                  <div>
                    <dt className="text-[#666666] mb-0.5">Arquitetura</dt>
                    <dd className="font-medium text-white">{software.systemRequirements.recommended.architecture}</dd>
                  </div>
                  {software.systemRequirements.recommended.additional && (
                    <div>
                      <dt className="text-[#666666] mb-0.5">Aceleração de Hardware</dt>
                      <dd className="text-[#888888]">{software.systemRequirements.recommended.additional}</dd>
                    </div>
                  )}
                </dl>
              </div>
            </div>
          )}

          {/* Tab 3: Changelog */}
          {activeTab === 'changelog' && (
            <div className="space-y-6">
              {software.changelog.map((entry, idx) => (
                <div key={idx} className="relative pl-6 pb-6 border-l border-[#242424] last:border-none last:pb-0">
                  <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-[#C0C0C0]" />
                  <div className="flex items-center gap-3 mb-2">
                    <span className="font-mono text-sm font-bold text-white">{entry.version}</span>
                    <span className="text-xs text-[#777777]">{entry.date}</span>
                    {entry.isLatest && (
                      <span className="text-[10px] font-semibold tracking-wider uppercase text-black bg-[#C0C0C0] px-2 py-0.5 rounded">
                        Mais Recente
                      </span>
                    )}
                  </div>
                  <ul className="space-y-1.5 text-xs text-[#888888]">
                    {entry.highlights.map((h, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2">
                        <span className="text-[#666666] select-none">—</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {/* Tab 4: Security & Installation */}
          {activeTab === 'seguranca' && (
            <div className="max-w-2xl space-y-5 text-xs text-[#888888] leading-relaxed">
              <h3 className="text-sm font-bold text-white tracking-tight">
                Instruções de Instalação e Execução no Windows
              </h3>
              
              <div className="p-4 bg-[#0a0a0a] border border-[#222222] rounded-lg space-y-2">
                <p className="font-medium text-white">1. Execução do Instalador</p>
                <p>
                  Baixe o arquivo <code className="text-[#C0C0C0] font-mono">{software.downloadFileName}</code> e execute com dois cliques. Se solicitado pelo Controle de Conta de Usuário (UAC), confirme para conceder as permissões necessárias.
                </p>
              </div>

              <div className="p-4 bg-[#0a0a0a] border border-[#222222] rounded-lg space-y-2">
                <p className="font-medium text-white">2. Filtro do Microsoft Defender SmartScreen</p>
                <p>
                  Por se tratar de um binário recém-compilado diretamente pela GLARICA CORP., o Windows SmartScreen pode exibir o aviso preventivo <em>"O Windows protegeu o computador"</em>. Clique no link <strong className="text-white">"Mais informações"</strong> e depois no botão <strong className="text-white">"Executar assim mesmo"</strong>.
                </p>
              </div>

              <div className="p-4 bg-[#0a0a0a] border border-[#222222] rounded-lg space-y-2">
                <p className="font-medium text-white">3. Conferência de Integridade SHA-256</p>
                <p>
                  Você pode validar o hash no PowerShell a qualquer momento executando:
                </p>
                <pre className="p-2.5 bg-[#050505] border border-[#1a1a1a] rounded text-[11px] font-mono text-neutral-300 overflow-x-auto">
                  Get-FileHash .\{software.downloadFileName} -Algorithm SHA256
                </pre>
              </div>
            </div>
          )}

        </div>

        {/* Bottom Call to Action */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-[#111111] border border-[#242424] rounded-xl">
          <div>
            <h4 className="text-base font-bold text-white">Pronto para começar?</h4>
            <p className="text-xs text-[#777777]">
              Baixe a versão oficial {software.version} compatível com o seu Windows 11 ou 10.
            </p>
          </div>
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onBack}
              className="w-full sm:w-auto px-4 py-2.5 text-xs font-medium text-[#888888] hover:text-white bg-[#181818] border border-[#282828] rounded-md transition-colors cursor-pointer"
            >
              Ver Outros Programas
            </button>
            <button
              onClick={() => onDownload(software)}
              className="w-full sm:w-auto px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black bg-white hover:bg-[#C0C0C0] rounded-md transition-all flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-4 h-4 text-black" />
              <span>Baixar Agora</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
