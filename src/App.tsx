import React, { useState, useEffect, useCallback } from 'react';
import { Software, SoftwareCategory } from './types/software';
import { softwareService } from './services/softwareService';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SoftwareCatalog } from './components/SoftwareCatalog';
import { SoftwareDetail } from './components/SoftwareDetail';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { DownloadModal } from './components/DownloadModal';
import { AdminPreviewDrawer } from './components/AdminPreviewDrawer';

export default function App() {
  const [softwares, setSoftwares] = useState<Software[]>([]);
  const [categories, setCategories] = useState<SoftwareCategory[]>([]);
  const [selectedSoftware, setSelectedSoftware] = useState<Software | null>(null);
  const [downloadTarget, setDownloadTarget] = useState<Software | null>(null);
  const [isAdminDrawerOpen, setIsAdminDrawerOpen] = useState(false);
  const [currentSection, setCurrentSection] = useState('inicio');

  // Carrega lista de softwares do repositório
  const loadData = useCallback(async () => {
    const list = await softwareService.getAll();
    setSoftwares(list);
    setCategories(softwareService.getCategories());
    return list;
  }, []);

  // Sincronização com a URL via hash (para URLs compartilháveis de cada software)
  const syncWithHash = useCallback((currentList: Software[]) => {
    const hash = window.location.hash.replace(/^#/, '');
    if (hash.startsWith('programa/') || hash.startsWith('software/')) {
      const slug = hash.split('/')[1];
      if (slug) {
        const found = currentList.find((s) => s.slug.toLowerCase() === slug.toLowerCase());
        if (found) {
          setSelectedSoftware(found);
          window.scrollTo({ top: 0, behavior: 'instant' as any });
          return;
        }
      }
    }
    // Caso contrário, limpa seleção se estiver na home
    if (!hash.startsWith('programa/') && !hash.startsWith('software/')) {
      setSelectedSoftware(null);
    }
  }, []);

  useEffect(() => {
    loadData().then((list) => {
      syncWithHash(list);
    });

    const handleHashChange = async () => {
      const list = await softwareService.getAll();
      syncWithHash(list);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [loadData, syncWithHash]);

  // Navegação para página individual de software com atualização de URL
  const handleSelectSoftware = (software: Software) => {
    setSelectedSoftware(software);
    window.location.hash = `programa/${software.slug}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Retorno ao catálogo principal
  const handleBackToCatalog = () => {
    setSelectedSoftware(null);
    window.location.hash = 'programas';
    setTimeout(() => {
      const element = document.getElementById('programas');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }, 50);
  };

  // Navegação pelos links da Navbar
  const handleNavigate = (sectionId: string) => {
    if (selectedSoftware) {
      setSelectedSoftware(null);
      window.location.hash = sectionId;
    }

    setCurrentSection(sectionId);

    setTimeout(() => {
      if (sectionId === 'inicio') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        window.location.hash = '';
      } else {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
          window.location.hash = sectionId;
        }
      }
    }, 100);
  };

  // Inicia fluxo de download com feedback
  const handleDownload = (software: Software) => {
    setDownloadTarget(software);
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col font-sans selection:bg-[#242424] selection:text-white relative">
      {/* Background Contínuo Unificado: Tech-grid e iluminação sutil integrada por todo o site */}
      <div className="fixed inset-0 bg-tech-grid opacity-30 pointer-events-none z-0" aria-hidden="true" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-gradient-to-b from-white/[0.035] via-[#C0C0C0]/[0.015] to-transparent blur-3xl pointer-events-none z-0" aria-hidden="true" />

      {/* Top Bar Fixa e Responsiva */}
      <Navbar
        onNavigate={handleNavigate}
        currentSection={selectedSection(currentSection, selectedSoftware)}
      />

      {/* Roteamento Condicional: Página Individual do Software vs Visão Principal */}
      <main className="flex-1 relative z-10">
        {selectedSoftware ? (
          <SoftwareDetail
            software={selectedSoftware}
            onBack={handleBackToCatalog}
            onDownload={handleDownload}
          />
        ) : (
          <>
            <Hero
              onExploreClick={() => handleNavigate('programas')}
              onAboutClick={() => handleNavigate('sobre')}
            />
            <SoftwareCatalog
              softwares={softwares}
              categories={categories}
              onSelectSoftware={handleSelectSoftware}
              onDownloadSoftware={handleDownload}
            />
            <AboutSection />
            <ContactSection />
          </>
        )}
      </main>

      {/* Rodapé Corporativo */}
      <Footer
        onNavigate={handleNavigate}
        onOpenAdminPreview={() => setIsAdminDrawerOpen(true)}
      />

      {/* Diálogo de Feedback e Execução de Download */}
      <DownloadModal
        software={downloadTarget}
        onClose={() => setDownloadTarget(null)}
      />

      {/* Painel de Demonstração do Gerenciamento para o Proprietário */}
      <AdminPreviewDrawer
        softwares={softwares}
        isOpen={isAdminDrawerOpen}
        onClose={() => setIsAdminDrawerOpen(false)}
        onDataChanged={loadData}
      />
    </div>
  );
}

function selectedSection(current: string, selectedSoftware: Software | null): string {
  if (selectedSoftware) return 'programas';
  return current;
}
