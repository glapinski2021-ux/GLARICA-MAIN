import React, { useState, useEffect } from 'react';
import { CheckCircle2, Download, X, Copy, Check, ShieldCheck, Terminal, AlertTriangle } from 'lucide-react';
import { Software } from '../types/software';
import { softwareService } from '../services/softwareService';

interface DownloadModalProps {
  software: Software | null;
  onClose: () => void;
}

export const DownloadModal: React.FC<DownloadModalProps> = ({ software, onClose }) => {
  const [copiedHash, setCopiedHash] = useState(false);
  const [downloadStep, setDownloadStep] = useState<'downloading' | 'ready'>('downloading');

  useEffect(() => {
    if (software) {
      setDownloadStep('downloading');
      // Execute the real download via service
      const timer = setTimeout(() => {
        softwareService.triggerDownload(software);
        setDownloadStep('ready');
      }, 700);

      return () => clearTimeout(timer);
    }
  }, [software]);

  if (!software) return null;

  const handleCopyHash = () => {
    navigator.clipboard.writeText(software.sha256);
    setCopiedHash(true);
    setTimeout(() => setCopiedHash(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div 
        className="bg-[#111111] border border-[#282828] rounded-xl max-w-lg w-full p-6 shadow-2xl relative silver-border-glow animate-in fade-in zoom-in-95 duration-200"
        role="dialog"
        aria-labelledby="download-title"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-[#777777] hover:text-white rounded-lg transition-colors cursor-pointer"
          aria-label="Fechar diálogo de download"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Status Header */}
        <div className="flex items-center gap-3.5 mb-5">
          {downloadStep === 'downloading' ? (
            <div className="w-10 h-10 rounded-full border-2 border-white/20 border-t-white animate-spin flex items-center justify-center" />
          ) : (
            <div className="w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
              <CheckCircle2 className="w-6 h-6 text-white" />
            </div>
          )}
          <div>
            <h3 id="download-title" className="text-lg font-bold text-white tracking-tight">
              {downloadStep === 'downloading' ? 'Iniciando Download...' : 'Download Iniciado!'}
            </h3>
            <p className="text-xs text-[#888888]">
              {software.name} · v{software.version}
            </p>
          </div>
        </div>

        {/* File Details Box */}
        <div className="bg-[#0a0a0a] border border-[#222222] rounded-lg p-4 space-y-2.5 mb-5 text-xs">
          <div className="flex justify-between items-center text-[#888888]">
            <span>Arquivo de Distribuição:</span>
            <span className="font-mono text-white text-[11px] select-all">{software.downloadFileName}</span>
          </div>
          <div className="flex justify-between items-center text-[#888888]">
            <span>Tamanho:</span>
            <span className="font-mono text-white">{software.fileSize}</span>
          </div>
          <div className="flex justify-between items-center text-[#888888]">
            <span>Tipo de Instalação:</span>
            <span className="text-white">{software.fileType}</span>
          </div>
          <div className="flex justify-between items-center text-[#888888]">
            <span>Arquitetura:</span>
            <span className="text-white">{software.windowsCompatibility}</span>
          </div>
        </div>

        {/* SHA-256 Checksum block */}
        <div className="mb-5">
          <div className="flex items-center justify-between text-[11px] text-[#777777] mb-1.5">
            <span className="font-mono uppercase">Assinatura SHA-256:</span>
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
          <div className="bg-[#050505] border border-[#222222] rounded p-2 text-[10px] font-mono text-[#888888] break-all select-all">
            {software.sha256}
          </div>
        </div>

        {/* Windows Notice */}
        <div className="p-3.5 bg-[#141414] border border-[#262626] rounded-lg text-xs text-[#888888] flex items-start gap-2.5 mb-6">
          <ShieldCheck className="w-4 h-4 text-[#C0C0C0] shrink-0 mt-0.5" />
          <div className="leading-relaxed text-[11px]">
            <strong className="text-white">Dica de Execução no Windows:</strong> Caso o navegador ou o Windows Defender SmartScreen exiba o aviso de arquivo baixado, clique em <em>"Mais informações"</em> e confirme em <em>"Executar assim mesmo"</em>. Nossos binários são livres de telemetria ou anúncios.
          </div>
        </div>

        {/* Modal Buttons */}
        <div className="flex items-center justify-between gap-3">
          <button
            onClick={() => softwareService.triggerDownload(software)}
            className="text-xs text-[#888888] hover:text-white underline underline-offset-4 cursor-pointer"
          >
            O download não começou? Clique para baixar novamente.
          </button>
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-black bg-white hover:bg-[#C0C0C0] rounded-md transition-colors cursor-pointer shrink-0"
          >
            Concluir
          </button>
        </div>

      </div>
    </div>
  );
};
