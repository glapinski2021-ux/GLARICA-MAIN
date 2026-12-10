import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  currentSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentSection }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuButton=useRef<HTMLButtonElement>(null);
  useEffect(()=>{if(!mobileMenuOpen)return;const close=(e:KeyboardEvent)=>{if(e.key==='Escape'){setMobileMenuOpen(false);menuButton.current?.focus()}};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[mobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'inicio', label: 'Início' },
    { id: 'programas', label: 'Programas' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'suporte', label: 'Suporte' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#080808]/90 backdrop-blur-md border-b border-[#242424] py-3.5 shadow-2xl shadow-black/80'
          : 'bg-transparent border-b border-white/[0.06] py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 lg:gap-8">
          {/* Zone 1: Brand Zone - Logotipo oficial GLARICA CORP. */}
          <button
            onClick={() => handleLinkClick('inicio')}
            className="flex items-center gap-3.5 group text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 rounded-md"
            aria-label="GLARICA CORP. Início"
          >
            <img
              src="/assets/aistudio/01-Logotipo_corporativo_GLARICA_met_lico_86425d15.png"
              alt="GLARICA CORP."
              className="w-10 h-10 object-contain rounded-lg p-0.5 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="font-extrabold tracking-widest text-base text-white group-hover:text-[#C0C0C0] transition-colors whitespace-nowrap">
                GLARICA
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#777777] font-medium uppercase -mt-0.5">
                CORP.
              </span>
            </div>
          </button>

          {/* Zone 2: Navigation Links (Desktop) */}
          <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = currentSection === link.id;
              return (
                <button
                  key={link.id}
                  aria-current={isActive?'page':undefined}
                  onClick={() => handleLinkClick(link.id)}
                  className={`transition-colors whitespace-nowrap cursor-pointer py-1 relative text-sm tracking-wide ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-[#777777] hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C0C0C0] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="hidden lg:flex items-center gap-4 shrink-0">
            <button
              onClick={() => handleLinkClick('programas')}
              className="px-4 py-2 text-xs font-semibold tracking-wider uppercase text-black bg-white hover:bg-[#C0C0C0] active:scale-[0.98] transition-all rounded-md shadow-sm flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <span>Explorar Softwares</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-black" />
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex lg:hidden items-center">
            <button
              ref={menuButton}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#C0C0C0] hover:text-white hover:bg-[#181818] rounded-md transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-400"
              aria-label="Alternar menu de navegação"
              aria-expanded={mobileMenuOpen}
              aria-controls={mobileMenuOpen?'mobile-navigation':undefined}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <nav id="mobile-navigation" aria-label="Navegação móvel" className="lg:hidden bg-[#0e0e0e] border-b border-[#242424] px-5 py-6 space-y-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                aria-current={currentSection===link.id?'page':undefined}
                onClick={() => handleLinkClick(link.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-base font-medium transition-colors cursor-pointer ${
                  currentSection === link.id
                    ? 'bg-[#181818] text-white'
                    : 'text-[#C0C0C0] hover:text-white hover:bg-[#141414]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>
          <div className="pt-3 border-t border-[#242424]">
            <button
              onClick={() => handleLinkClick('programas')}
              className="w-full py-3 text-center text-xs font-semibold tracking-wider uppercase text-black bg-white hover:bg-[#C0C0C0] rounded-md transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explorar Catálogo de Programas</span>
              <ArrowUpRight className="w-4 h-4 text-black" />
            </button>
          </div>
        </nav>
      )}
    </header>
  );
};
