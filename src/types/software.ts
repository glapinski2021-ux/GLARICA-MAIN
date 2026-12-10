/**
 * Tipos conceituais e estruturais para a plataforma de softwares da GLARICA CORP.
 * Arquitetura preparada para integração com APIs REST, Firestore ou Cloud SQL.
 */

export type SoftwareCategory = 
  | 'Todos'
  | 'Segurança & Rede'
  | 'Automação & Produtividade'
  | 'Utilitários do Sistema'
  | 'Multimídia & Áudio'
  | 'Ferramentas do Desenvolvedor';

export type SoftwareStatus = 'disponivel' | 'beta' | 'em_breve' | 'atualizado';

export interface SystemRequirements {
  os: string;
  processor: string;
  ram: string;
  storage: string;
  architecture: string;
  additional?: string;
}

export interface ChangelogItem {
  version: string;
  date: string;
  highlights: string[];
  isLatest?: boolean;
}

export interface SoftwareFeature {
  title: string;
  description: string;
  badge?: string;
}

export interface Software {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: Exclude<SoftwareCategory, 'Todos'>;
  version: string;
  releaseDate: string;
  updatedAt: string;
  icon: string; // SVG icon identifier or image path
  screenshots: string[];
  windowsCompatibility: string; // Ex: "Windows 11 / Windows 10 (64-bit)"
  systemRequirements: {
    minimum: SystemRequirements;
    recommended: SystemRequirements;
  };
  fileSize: string; // Ex: "34.8 MB"
  fileType: string; // Ex: ".exe (Instalador)" ou ".zip (Portátil)"
  downloadFileName: string; // Ex: "GlaricaSentinel-v3.4.2-x64-Setup.exe"
  downloadUrl?: string; // URL direta de download quando configurada
  sha256: string;
  status: SoftwareStatus;
  developer: {
    name: string;
    organization: string;
    signatureStatus: string;
  };
  features: SoftwareFeature[];
  changelog: ChangelogItem[];
  downloadsCount: number;
  featured?: boolean;
}
