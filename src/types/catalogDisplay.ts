import type { CatalogCategory, CatalogPlatform } from './catalog';
export const CATEGORY_LABELS: Record<CatalogCategory,string> = {
  'security-network':'Segurança & Rede',
  'automation-productivity':'Automação & Produtividade',
  'system-utilities':'Utilitários do Sistema',
  'multimedia-audio':'Multimídia & Áudio',
  'developer-tools':'Ferramentas do Desenvolvedor'
};
export const PLATFORM_LABELS: Record<CatalogPlatform,string> = {
  'windows-x64':'Windows x64', 'windows-arm64':'Windows ARM64', 'windows-x86':'Windows x86', 'windows-multi':'Windows (múltiplas arquiteturas)'
};
export function formatSize(bytes:number):string {
  return bytes >= 1048576 ? (bytes/1048576).toLocaleString('pt-BR',{maximumFractionDigits:1})+' MiB'
    : bytes >= 1024 ? (bytes/1024).toLocaleString('pt-BR',{maximumFractionDigits:1})+' KiB' : bytes+' B';
}
export const formatDate = (ms:number) => new Date(ms).toLocaleDateString('pt-BR');
export const normalizeSearch = (value:string) => value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
