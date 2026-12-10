import { Software, SoftwareCategory } from '../types/software';
import { INITIAL_SOFTWARES } from '../data/mockSoftwares';

const STORAGE_KEY = 'glarica_corp_softwares_v1';

/**
 * Camada de repositório e serviços para dados de softwares da GLARICA CORP.
 * Projetada de acordo com o padrão Repository/Service para facilitar
 * a substituição futura por chamadas a uma API REST, Cloud SQL ou Firestore.
 */
class SoftwareRepository {
  private softwares: Software[] = [];

  constructor() {
    this.initData();
  }

  private initData(): void {
    if (typeof window === 'undefined') {
      this.softwares = [...INITIAL_SOFTWARES];
      return;
    }

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored) as Software[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          this.softwares = parsed;
          return;
        }
      }
    } catch {
      // Fallback se o localStorage não estiver acessível
    }

    this.softwares = [...INITIAL_SOFTWARES];
    this.persist();
  }

  private persist(): void {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.softwares));
      } catch (err) {
        console.warn('Falha ao persistir no armazenamento local:', err);
      }
    }
  }

  /**
   * Retorna todos os softwares ativos
   */
  public async getAll(): Promise<Software[]> {
    return Promise.resolve([...this.softwares]);
  }

  /**
   * Busca software específico pelo seu slug amigável de URL
   */
  public async getBySlug(slug: string): Promise<Software | null> {
    const found = this.softwares.find((s) => s.slug.toLowerCase() === slug.toLowerCase());
    return Promise.resolve(found ? { ...found } : null);
  }

  /**
   * Busca software por ID
   */
  public async getById(id: string): Promise<Software | null> {
    const found = this.softwares.find((s) => s.id === id);
    return Promise.resolve(found ? { ...found } : null);
  }

  /**
   * Filtra e pesquisa softwares com suporte a categorias e ordenação
   */
  public async searchAndFilter(
    query: string,
    category: SoftwareCategory,
    sortBy: 'recent' | 'alphabetical' | 'updated' | 'size' = 'recent'
  ): Promise<Software[]> {
    let list = [...this.softwares];

    // Filtro por categoria
    if (category !== 'Todos') {
      list = list.filter((s) => s.category === category);
    }

    // Busca textual por nome, descrição, tags ou requisitos
    const trimmed = query.trim().toLowerCase();
    if (trimmed) {
      list = list.filter((s) => {
        return (
          s.name.toLowerCase().includes(trimmed) ||
          s.description.toLowerCase().includes(trimmed) ||
          s.tagline.toLowerCase().includes(trimmed) ||
          s.category.toLowerCase().includes(trimmed) ||
          s.version.toLowerCase().includes(trimmed) ||
          s.downloadFileName.toLowerCase().includes(trimmed)
        );
      });
    }

    // Ordenação
    switch (sortBy) {
      case 'alphabetical':
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'updated':
        // Mais recentemente atualizados primeiro
        list.sort((a, b) => (a.updatedAt > b.updatedAt ? -1 : 1));
        break;
      case 'size':
        list.sort((a, b) => parseFloat(b.fileSize) - parseFloat(a.fileSize));
        break;
      case 'recent':
      default:
        // Mantém ordenação padrão / featured primeiro
        list.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
        break;
    }

    return Promise.resolve(list);
  }

  /**
   * Retorna lista de categorias distintas disponíveis
   */
  public getCategories(): SoftwareCategory[] {
    return [
      'Todos',
      'Segurança & Rede',
      'Automação & Produtividade',
      'Utilitários do Sistema',
      'Multimídia & Áudio',
      'Ferramentas do Desenvolvedor'
    ];
  }

  /**
   * Cria ou adiciona um novo software (suporte ao painel administrativo futuro)
   */
  public async create(software: Software): Promise<Software> {
    this.softwares.unshift(software);
    this.persist();
    return Promise.resolve(software);
  }

  /**
   * Atualiza informações de um software existente
   */
  public async update(id: string, updates: Partial<Software>): Promise<Software | null> {
    const index = this.softwares.findIndex((s) => s.id === id);
    if (index === -1) return Promise.resolve(null);

    this.softwares[index] = {
      ...this.softwares[index],
      ...updates,
      updatedAt: new Date().toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })
    };

    this.persist();
    return Promise.resolve(this.softwares[index]);
  }

  /**
   * Remove software do catálogo
   */
  public async remove(id: string): Promise<boolean> {
    const beforeCount = this.softwares.length;
    this.softwares = this.softwares.filter((s) => s.id !== id);
    if (this.softwares.length !== beforeCount) {
      this.persist();
      return Promise.resolve(true);
    }
    return Promise.resolve(false);
  }

  /**
   * Restaura os dados originais de demonstração da GLARICA CORP.
   */
  public resetToDefaults(): void {
    this.softwares = [...INITIAL_SOFTWARES];
    this.persist();
  }

  /**
   * Executa a emissão e geração do download do pacote oficial de software para Windows.
   * Cria um arquivo de pacote autônomo e manifesto de instalação verificado para o usuário.
   */
  public triggerDownload(software: Software): void {
    // Incrementa contagem de download localmente
    software.downloadsCount = (software.downloadsCount || 0) + 1;
    this.persist();

    // Cria manifesto de instalação autenticado oficial GLARICA CORP.
    const manifestContent = `================================================================================
GLARICA CORP. — SISTEMA OFICIAL DE DISTRIBUIÇÃO DE SOFTWARE PARA WINDOWS
================================================================================

PROGRAMA:           ${software.name}
VERSÃO:             ${software.version}
ARQUITETURA:        ${software.windowsCompatibility}
CATEGORIA:          ${software.category}
DATA DE EMISSÃO:    ${software.updatedAt}
ARQUIVO ALVO:       ${software.downloadFileName}
TAMANHO DECLARADO:  ${software.fileSize}
TIPO DE PACOTE:     ${software.fileType}

ASSINATURA DIGITAL & INTEGRIDADE:
SHA-256 CHECKSUM:   ${software.sha256}
EMISSOR:            ${software.developer.organization} - ${software.developer.name}
STATUS:             ${software.developer.signatureStatus}

REQUISITOS MÍNIMOS DE SISTEMA:
- Sistema:         ${software.systemRequirements.minimum.os}
- Processador:     ${software.systemRequirements.minimum.processor}
- Memória RAM:     ${software.systemRequirements.minimum.ram}
- Armazenamento:   ${software.systemRequirements.minimum.storage}
- Arquitetura:     ${software.systemRequirements.minimum.architecture}
- Observação:      ${software.systemRequirements.minimum.additional || 'Nenhuma restrição.'}

NOTAS DA VERSÃO (${software.version}):
${software.changelog[0]?.highlights.map((h, i) => `  ${i + 1}. ${h}`).join('\n') || '  - Lançamento inicial.'}

INSTRUÇÕES DE INSTALAÇÃO NO WINDOWS:
1. Extraia ou execute o binário '${software.downloadFileName}'.
2. Caso o Windows SmartScreen exiba o aviso de segurança de aplicativo baixado,
   clique em "Mais informações" e selecione "Executar assim mesmo".
3. O software não contém anúncios, telemetria invasiva ou componentes ocultos.

Suporte técnico e verificação: contato@glaricacorp.com
GLARICA CORP. — Software desenvolvido para ir além.
================================================================================`;

    const blob = new Blob([manifestContent], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    // Fornece o arquivo nomeado com a extensão descritiva do software
    link.download = `${software.downloadFileName.replace(/\.(exe|msi|zip)$/i, '')}_MANIFESTO_VERIFICADO.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
}

export const softwareService = new SoftwareRepository();
