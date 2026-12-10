import React, { useState, useMemo } from 'react';
import { Search, Download, ExternalLink, SlidersHorizontal, Sparkles, AlertCircle, HardDrive } from 'lucide-react';
import { Software, SoftwareCategory } from '../types/software';
import { SoftwareIcon } from './SoftwareIcon';

interface SoftwareCatalogProps {
  softwares: Software[];
  categories: SoftwareCategory[];
  onSelectSoftware: (software: Software) => void;
  onDownloadSoftware: (software: Software) => void;
}

export const SoftwareCatalog: React.FC<SoftwareCatalogProps> = ({
  softwares,
  categories,
  onSelectSoftware,
  onDownloadSoftware
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<SoftwareCategory>('Todos');
  const [sortBy, setSortBy] = useState<'recent' | 'alphabetical' | 'updated' | 'size'>('recent');

  // Filtragem e ordenação em tempo real
  const filteredSoftwares = useMemo(() => {
    let result = [...softwares];

    if (selectedCategory !== 'Todos') {
      result = result.filter((item) => item.category === selectedCategory);
    }

    const q = searchQuery.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.tagline.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.version.toLowerCase().includes(q)
      );
    }

    switch (sortBy) {
      case 'alphabetical':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'updated':
        result.sort((a, b) => (a.updatedAt > b.updatedAt ? -1 : 1));
        break;
      case 'size':
        result.sort((a, b) => parseFloat(b.fileSize) - parseFloat(a.fileSize));
        break;
      case 'recent':
      default:
        result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return result;
  }, [softwares, selectedCategory, searchQuery, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('Todos');
    setSortBy('recent');
  };

  return (
    <section id="programas" className="pt-8 pb-10 md:pt-10 md:pb-14 relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-5">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#777777] uppercase mb-1.5">
              <span>Distribuição Oficial</span>
              <span aria-hidden="true">·</span>
              <span>Windows 64-bit</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Catálogo de Softwares
            </h2>
            <p className="text-xs sm:text-sm text-[#C0C0C0] mt-1 max-w-xl">
              Soluções projetadas pela GLARICA CORP. com alto padrão de acabamento, segurança verificada e desempenho nativo.
            </p>
          </div>

          {/* Quick Counter */}
          <div className="text-xs font-mono text-[#777777] bg-[#111111] border border-[#242424] px-3 py-1.5 rounded-md self-start md:self-auto">
            <span className="text-white font-semibold tabular-nums">{filteredSoftwares.length}</span>{' '}
            {filteredSoftwares.length === 1 ? 'programa disponível' : 'programas disponíveis'}
          </div>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-[#111111] border border-[#242424] rounded-xl p-3.5 sm:p-4 mb-6 shadow-lg shadow-black/60">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar programa por nome, funcionalidade ou versão..."
                className="w-full bg-[#080808] border border-[#242424] rounded-lg pl-10 pr-4 py-2.5 text-sm text-white placeholder-[#555555] focus:outline-none focus:border-[#C0C0C0]/60 transition-colors font-sans"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#777777] hover:text-white transition-colors cursor-pointer"
                >
                  Limpar
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 shrink-0">
              <label htmlFor="sort-select" className="text-xs text-[#777777] flex items-center gap-1.5 whitespace-nowrap">
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Ordenar:</span>
              </label>
              <select
                id="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-[#080808] border border-[#242424] text-xs font-medium text-white rounded-lg px-3 py-2.5 focus:outline-none focus:border-[#C0C0C0]/60 transition-colors cursor-pointer"
              >
                <option value="recent">Mais Recentes</option>
                <option value="alphabetical">Ordem Alfabética (A-Z)</option>
                <option value="updated">Atualizados Recentemente</option>
                <option value="size">Tamanho do Arquivo</option>
              </select>
            </div>
          </div>

          {/* Category Tabs (Segmented interactive buttons) */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-4 mt-4 border-t border-[#1c1c1c] no-scrollbar">
            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-1.5 text-xs font-medium rounded-md whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-black font-semibold shadow-sm'
                      : 'text-[#888888] hover:text-white hover:bg-[#181818]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Software Cards Grid */}
        {filteredSoftwares.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSoftwares.map((software) => (
              <div
                key={software.id}
                className="bg-[#111111] border border-[#242424] hover:border-[#C0C0C0]/40 rounded-xl overflow-hidden transition-all duration-300 flex flex-col group silver-border-glow"
              >
                {/* Card Visual Header / Screenshot preview if available - Clicável */}
                {software.screenshots && software.screenshots.length > 0 ? (
                  <div 
                    onClick={() => onSelectSoftware(software)}
                    className="relative h-44 w-full bg-[#080808] overflow-hidden border-b border-[#242424] cursor-pointer group/img"
                    title={`Clique para ver detalhes de ${software.name}`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectSoftware(software);
                      }
                    }}
                  >
                    <img
                      src={software.screenshots[0]}
                      alt={`Interface do ${software.name}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top opacity-85 group-hover/img:opacity-100 group-hover:scale-105 transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-transparent to-transparent pointer-events-none" />
                    
                    {/* Category unboxed tag */}
                    <div className="absolute top-3 left-3 bg-[#080808]/85 backdrop-blur-md px-2.5 py-1 rounded text-[11px] font-medium text-[#C0C0C0] border border-[#242424]">
                      {software.category}
                    </div>

                    {software.featured && (
                      <div className="absolute top-3 right-3 bg-white/10 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-semibold tracking-wider uppercase text-white border border-white/20">
                        Destaque
                      </div>
                    )}
                  </div>
                ) : (
                  <div 
                    onClick={() => onSelectSoftware(software)}
                    className="h-28 w-full bg-[#141414] border-b border-[#242424] p-5 flex items-center justify-between cursor-pointer group/icon"
                    title={`Clique para ver detalhes de ${software.name}`}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectSoftware(software);
                      }
                    }}
                  >
                    <div className="p-3 bg-[#1e1e1e] border border-[#2e2e2e] group-hover/icon:border-[#C0C0C0]/50 rounded-lg text-white transition-colors">
                      <SoftwareIcon name={software.icon} className="w-6 h-6 text-[#C0C0C0]" />
                    </div>
                    <span className="text-xs text-[#777777] font-medium flex items-center gap-1">
                      <span>{software.category}</span>
                      <ExternalLink className="w-3 h-3 opacity-0 group-hover/icon:opacity-100 transition-opacity text-[#C0C0C0]" />
                    </span>
                  </div>
                )}

                {/* Card Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Header: Title and Version */}
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 
                        onClick={() => onSelectSoftware(software)}
                        className="text-lg font-bold text-white group-hover:text-[#C0C0C0] hover:underline underline-offset-4 cursor-pointer transition-colors tracking-tight"
                        title={`Ver detalhes de ${software.name}`}
                      >
                        {software.name}
                      </h3>
                      <span className="text-xs font-mono font-medium text-[#888888] bg-[#181818] px-2 py-0.5 rounded border border-[#282828] shrink-0">
                        {software.version}
                      </span>
                    </div>

                    {/* Short Description */}
                    <p className="text-xs text-[#888888] leading-relaxed line-clamp-2 mb-4">
                      {software.description}
                    </p>

                    {/* Metadata unboxed inline list */}
                    <div className="text-[11px] text-[#777777] space-y-1 mb-5 pb-4 border-b border-[#1c1c1c]">
                      <div className="flex items-center justify-between">
                        <span>Compatibilidade:</span>
                        <span className="text-[#C0C0C0] font-medium">{software.windowsCompatibility.split('(')[0]}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>Tamanho:</span>
                        <span className="text-[#C0C0C0] font-mono">{software.fileSize}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="grid grid-cols-2 gap-2.5 pt-2">
                    <button
                      onClick={() => onSelectSoftware(software)}
                      className="px-3 py-2 text-xs font-medium text-white bg-[#181818] hover:bg-[#222222] border border-[#2c2c2c] rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <span>Saiba mais</span>
                      <ExternalLink className="w-3 h-3 text-[#777777]" />
                    </button>
                    <button
                      onClick={() => onDownloadSoftware(software)}
                      className="px-3 py-2 text-xs font-semibold text-black bg-white hover:bg-[#C0C0C0] active:scale-[0.98] rounded-md transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 text-black" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="p-12 text-center bg-[#111111] border border-[#242424] rounded-xl max-w-lg mx-auto">
            <AlertCircle className="w-10 h-10 text-[#777777] mx-auto mb-4" />
            <h3 className="text-base font-semibold text-white mb-2">Nenhum software encontrado</h3>
            <p className="text-xs text-[#777777] mb-6 leading-relaxed">
              Não encontramos nenhum programa correspondente aos critérios de busca ou filtros selecionados.
            </p>
            <button
              onClick={handleResetFilters}
              className="px-4 py-2 text-xs font-semibold text-black bg-white hover:bg-[#C0C0C0] rounded-md transition-colors cursor-pointer"
            >
              Restaurar todos os filtros
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
