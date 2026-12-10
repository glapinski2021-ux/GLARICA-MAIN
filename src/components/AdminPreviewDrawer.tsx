import React, { useState } from 'react';
import { X, Plus, Edit2, Trash2, RotateCcw, Check, AlertCircle, Database, Layers } from 'lucide-react';
import { Software, SoftwareCategory } from '../types/software';
import { softwareService } from '../services/softwareService';

interface AdminPreviewDrawerProps {
  softwares: Software[];
  isOpen: boolean;
  onClose: () => void;
  onDataChanged: () => void;
}

export const AdminPreviewDrawer: React.FC<AdminPreviewDrawerProps> = ({
  softwares,
  isOpen,
  onClose,
  onDataChanged
}) => {
  const [editingSoftware, setEditingSoftware] = useState<Software | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  // Form fields
  const [formState, setFormState] = useState<Partial<Software>>({
    name: '',
    slug: '',
    tagline: '',
    description: '',
    longDescription: '',
    category: 'Utilitários do Sistema',
    version: '1.0.0',
    windowsCompatibility: 'Windows 11 / Windows 10 (64-bit)',
    fileSize: '25.0 MB',
    fileType: '.exe (Instalador)',
    downloadFileName: 'NovoSoftware_v1.0.0_Setup.exe',
    sha256: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    icon: 'Terminal'
  });

  if (!isOpen) return null;

  const showFeedback = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  const handleStartCreate = () => {
    setIsCreating(true);
    setEditingSoftware(null);
    setFormState({
      name: '',
      slug: '',
      tagline: '',
      description: '',
      longDescription: '',
      category: 'Utilitários do Sistema',
      version: '1.0.0',
      windowsCompatibility: 'Windows 11 / Windows 10 (64-bit)',
      fileSize: '25.0 MB',
      fileType: '.exe (Instalador)',
      downloadFileName: 'NovoSoftware_v1.0.0_Setup.exe',
      sha256: 'a1b2c3d4e5f60718293a4b5c6d7e8f90123456789abcdef0123456789abcdef0',
      icon: 'Terminal'
    });
  };

  const handleStartEdit = (item: Software) => {
    setIsCreating(false);
    setEditingSoftware(item);
    setFormState({ ...item });
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Tem certeza que deseja remover o software "${name}" do catálogo de demonstração?`)) {
      await softwareService.remove(id);
      onDataChanged();
      showFeedback(`Software "${name}" removido com sucesso.`);
    }
  };

  const handleResetDefaults = () => {
    if (confirm('Deseja restaurar os softwares de demonstração originais da GLARICA CORP.?')) {
      softwareService.resetToDefaults();
      onDataChanged();
      setEditingSoftware(null);
      setIsCreating(false);
      showFeedback('Catálogo restaurado para as configurações padrão.');
    }
  };

  const handleSaveForm = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formState.name?.trim()) {
      alert('O nome do software é obrigatório.');
      return;
    }

    const generatedSlug = formState.slug?.trim() || formState.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    if (isCreating) {
      const newSoftware: Software = {
        id: `custom-${Date.now()}`,
        slug: generatedSlug,
        name: formState.name || 'Novo Programa',
        tagline: formState.tagline || 'Utilitário de alto desempenho para Windows.',
        description: formState.description || 'Software desenvolvido com precisão técnica para o ecossistema Windows.',
        longDescription: formState.longDescription || formState.description || 'Descrição detalhada do software.',
        category: (formState.category as any) || 'Utilitários do Sistema',
        version: formState.version || '1.0.0',
        releaseDate: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }),
        updatedAt: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }),
        icon: formState.icon || 'Layers',
        screenshots: [],
        windowsCompatibility: formState.windowsCompatibility || 'Windows 11 / 10 64-bit',
        systemRequirements: {
          minimum: {
            os: 'Windows 10 64-bit',
            processor: 'Processador x64 dual core',
            ram: '2 GB',
            storage: '100 MB',
            architecture: 'x64'
          },
          recommended: {
            os: 'Windows 11 64-bit',
            processor: 'Processador x64 quad core',
            ram: '4 GB',
            storage: '250 MB',
            architecture: 'x64'
          }
        },
        fileSize: formState.fileSize || '25.0 MB',
        fileType: formState.fileType || '.exe (Instalador)',
        downloadFileName: formState.downloadFileName || `${formState.name?.replace(/\s+/g, '')}_v1.0.0_Setup.exe`,
        sha256: formState.sha256 || 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        status: 'disponivel',
        developer: {
          name: 'Divisão de Desenvolvimento',
          organization: 'GLARICA CORP.',
          signatureStatus: 'Assinatura Digital SHA-256 Verificada'
        },
        features: [
          {
            title: 'Desempenho Otimizado',
            description: 'Compilado para execução de baixo consumo no Windows.'
          }
        ],
        changelog: [
          {
            version: formState.version || 'v1.0.0',
            date: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' }),
            highlights: ['Lançamento inicial na plataforma GLARICA CORP.'],
            isLatest: true
          }
        ],
        downloadsCount: 0
      };

      await softwareService.create(newSoftware);
      showFeedback(`Software "${newSoftware.name}" cadastrado com sucesso.`);
    } else if (editingSoftware) {
      await softwareService.update(editingSoftware.id, {
        name: formState.name,
        tagline: formState.tagline,
        description: formState.description,
        version: formState.version,
        category: formState.category as any,
        fileSize: formState.fileSize,
        fileType: formState.fileType,
        downloadFileName: formState.downloadFileName,
        sha256: formState.sha256
      });
      showFeedback(`Software "${formState.name}" atualizado.`);
    }

    onDataChanged();
    setIsCreating(false);
    setEditingSoftware(null);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-2xl bg-[#0e0e0e] border-l border-[#242424] h-full overflow-y-auto flex flex-col shadow-2xl animate-in slide-in-from-right duration-300">
        
        {/* Header */}
        <div className="p-6 border-b border-[#242424] flex items-center justify-between sticky top-0 bg-[#0e0e0e]/95 backdrop-blur-md z-10">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-[#181818] border border-[#282828] rounded-lg">
              <Database className="w-5 h-5 text-[#C0C0C0]" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white tracking-tight">
                Gerenciamento de Softwares
              </h3>
              <p className="text-xs text-[#777777]">
                Arquitetura desacoplada pronta para futuras integrações de banco de dados
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#777777] hover:text-white rounded-lg transition-colors cursor-pointer"
            aria-label="Fechar gaveta de gerenciamento"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Notification Toast */}
        {notification && (
          <div className="mx-6 mt-4 p-3 bg-white/10 border border-white/20 text-xs text-white rounded-md flex items-center gap-2">
            <Check className="w-4 h-4 text-white" />
            <span>{notification}</span>
          </div>
        )}

        {/* Content Body */}
        <div className="p-6 flex-1 space-y-6">
          
          {/* Architectural Notice */}
          <div className="p-4 bg-[#141414] border border-[#262626] rounded-lg text-xs text-[#888888] space-y-1">
            <p className="font-semibold text-white">Preparação Arquitetural Conforme Requisitos (Seção 6 & 7):</p>
            <p>
              Os dados e regras de negócio estão encapsulados em <code>softwareService.ts</code>. Todas as alterações feitas aqui refletem imediatamente na interface e persistem localmente, permitindo plugar uma API REST ou Cloud SQL no futuro sem reescrever telas.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between gap-3">
            {!isCreating && !editingSoftware && (
              <button
                onClick={handleStartCreate}
                className="px-4 py-2 text-xs font-semibold text-black bg-white hover:bg-[#C0C0C0] rounded-md transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4 text-black" />
                <span>Cadastrar Novo Software</span>
              </button>
            )}

            <button
              onClick={handleResetDefaults}
              className="px-3.5 py-2 text-xs font-medium text-[#888888] hover:text-white bg-[#181818] border border-[#282828] rounded-md transition-colors flex items-center gap-1.5 cursor-pointer ml-auto"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restaurar Originais</span>
            </button>
          </div>

          {/* Form for Create / Edit */}
          {(isCreating || editingSoftware) && (
            <form onSubmit={handleSaveForm} className="bg-[#141414] border border-[#282828] rounded-xl p-5 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#222222]">
                <h4 className="text-sm font-bold text-white">
                  {isCreating ? 'Cadastrar Novo Software para Windows' : `Editar ${editingSoftware?.name}`}
                </h4>
                <button
                  type="button"
                  onClick={() => {
                    setIsCreating(false);
                    setEditingSoftware(null);
                  }}
                  className="text-xs text-[#777777] hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-[#888888] mb-1 font-medium">Nome do Programa *</label>
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Ex: GLARICA Code Studio"
                    className="w-full bg-[#080808] border border-[#282828] rounded px-3 py-2 text-white text-xs focus:outline-none focus:border-[#C0C0C0]"
                  />
                </div>

                <div>
                  <label className="block text-[#888888] mb-1 font-medium">Categoria</label>
                  <select
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value as any })}
                    className="w-full bg-[#080808] border border-[#282828] rounded px-2.5 py-2 text-white text-xs focus:outline-none focus:border-[#C0C0C0] cursor-pointer"
                  >
                    <option value="Segurança & Rede">Segurança & Rede</option>
                    <option value="Automação & Produtividade">Automação & Produtividade</option>
                    <option value="Utilitários do Sistema">Utilitários do Sistema</option>
                    <option value="Multimídia & Áudio">Multimídia & Áudio</option>
                    <option value="Ferramentas do Desenvolvedor">Ferramentas do Desenvolvedor</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div>
                  <label className="block text-[#888888] mb-1 font-medium">Versão Atual</label>
                  <input
                    type="text"
                    value={formState.version}
                    onChange={(e) => setFormState({ ...formState, version: e.target.value })}
                    placeholder="1.0.0"
                    className="w-full bg-[#080808] border border-[#282828] rounded px-3 py-2 text-white text-xs font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[#888888] mb-1 font-medium">Tamanho do Arquivo</label>
                  <input
                    type="text"
                    value={formState.fileSize}
                    onChange={(e) => setFormState({ ...formState, fileSize: e.target.value })}
                    placeholder="Ex: 32.4 MB"
                    className="w-full bg-[#080808] border border-[#282828] rounded px-3 py-2 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[#888888] mb-1 font-medium">Tipo de Arquivo</label>
                  <input
                    type="text"
                    value={formState.fileType}
                    onChange={(e) => setFormState({ ...formState, fileType: e.target.value })}
                    placeholder=".exe (Instalador)"
                    className="w-full bg-[#080808] border border-[#282828] rounded px-3 py-2 text-white text-xs"
                  />
                </div>
              </div>

              <div className="text-xs">
                <label className="block text-[#888888] mb-1 font-medium">Nome do Arquivo de Download</label>
                <input
                  type="text"
                  value={formState.downloadFileName}
                  onChange={(e) => setFormState({ ...formState, downloadFileName: e.target.value })}
                  placeholder="GlaricaApp_v1.0.0_Setup.exe"
                  className="w-full bg-[#080808] border border-[#282828] rounded px-3 py-2 text-white text-xs font-mono"
                />
              </div>

              <div className="text-xs">
                <label className="block text-[#888888] mb-1 font-medium">Tagline / Resumo Curto</label>
                <input
                  type="text"
                  value={formState.tagline}
                  onChange={(e) => setFormState({ ...formState, tagline: e.target.value })}
                  placeholder="Descrição de uma linha para o hero e cards"
                  className="w-full bg-[#080808] border border-[#282828] rounded px-3 py-2 text-white text-xs"
                />
              </div>

              <div className="text-xs">
                <label className="block text-[#888888] mb-1 font-medium">Descrição Detalhada</label>
                <textarea
                  rows={3}
                  value={formState.description}
                  onChange={(e) => setFormState({ ...formState, description: e.target.value })}
                  placeholder="Detalhes sobre o software para a página individual..."
                  className="w-full bg-[#080808] border border-[#282828] rounded p-2.5 text-white text-xs"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsCreating(false);
                    setEditingSoftware(null);
                  }}
                  className="px-3 py-2 text-xs text-[#888888] hover:text-white cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-black bg-white hover:bg-[#C0C0C0] rounded cursor-pointer"
                >
                  Salvar Programa
                </button>
              </div>
            </form>
          )}

          {/* List of currently registered softwares */}
          <div className="space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#777777]">
              Softwares Atualmente Cadastrados ({softwares.length})
            </h4>

            <div className="space-y-2">
              {softwares.map((sw) => (
                <div
                  key={sw.id}
                  className="p-3.5 bg-[#141414] border border-[#242424] hover:border-[#333333] rounded-lg flex items-center justify-between gap-4 transition-colors"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-xs text-white truncate">{sw.name}</span>
                      <span className="text-[10px] font-mono text-[#888888] bg-[#1e1e1e] px-1.5 py-0.5 rounded">
                        v{sw.version}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#777777] truncate mt-0.5">{sw.category} · {sw.fileSize}</p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => handleStartEdit(sw)}
                      className="p-2 text-[#888888] hover:text-white bg-[#1a1a1a] hover:bg-[#252525] rounded transition-colors cursor-pointer"
                      title="Editar informações"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(sw.id, sw.name)}
                      className="p-2 text-[#888888] hover:text-red-400 bg-[#1a1a1a] hover:bg-red-950/40 rounded transition-colors cursor-pointer"
                      title="Excluir do catálogo"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
