import React, { useState, useEffect, useRef } from 'react';
import {
  Cpu,
  Terminal,
  GitCompare,
  PlayCircle,
  Layers,
  Compass,
  BookOpen,
  Sliders,
  Activity,
  Sparkles,
  Check,
  ChevronDown,
} from 'lucide-react';
import { Language, translations } from '../i18n';
import {
  BACKGROUND_THEMES,
  BackgroundThemeId,
  usePrefersReducedMotion,
} from './MotherboardBackground';
import { EmailImageTrigger, PORTRAIT_IMAGE_SRC } from './EmailImageTrigger';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  bgTheme: BackgroundThemeId;
  setBgTheme: (theme: BackgroundThemeId) => void;
  isDemoMode: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  language,
  setLanguage,
  bgTheme,
  setBgTheme,
  isDemoMode,
}) => {
  const t = translations[language];
  const [frequency, setFrequency] = useState(466.16);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const interval = setInterval(() => {
      setFrequency(Number((466.1 + Math.random() * 0.15).toFixed(2)));
    }, 2200);
    return () => clearInterval(interval);
  }, [reducedMotion]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const navItems = [
    { id: 'studio', label: t.studioTab, icon: Terminal },
    { id: 'comparator', label: t.comparatorTab, icon: GitCompare },
    { id: 'playground', label: t.playgroundTab, icon: PlayCircle },
    { id: 'matrix', label: t.matrixTab, icon: Layers },
    { id: 'advisor', label: t.advisorTab, icon: Compass },
    { id: 'migration', label: t.migrationTab, icon: BookOpen },
    { id: 'region', label: t.regionTab, icon: Sliders },
  ];

  const getThemeCopy = (id: BackgroundThemeId) => {
    switch (id) {
      case 'matrix-emerald':
        return { name: t.bgMatrixName, desc: t.bgMatrixDesc };
      case 'circuit-cyan':
        return { name: t.bgCyanName, desc: t.bgCyanDesc };
      case 'data-violet':
        return { name: t.bgVioletName, desc: t.bgVioletDesc };
      default:
        return { name: t.bgOriginalName, desc: t.bgOriginalDesc };
    }
  };

  const activeThemeMeta =
    BACKGROUND_THEMES.find((item) => item.id === bgTheme) || BACKGROUND_THEMES[0];

  return (
    <header className="flame-header relative z-30 backdrop-blur-md sticky top-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Branding + Always-Visible Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 py-3.5">
          {/* Logo & Official Avatar */}
          <div className="flex items-center space-x-3.5 min-w-0">
            <div className="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-xl overflow-hidden border-2 border-red-500/90 shadow-[0_0_16px_rgba(255,36,64,0.75)]">
              <img
                src={PORTRAIT_IMAGE_SRC}
                alt="Opnibox AI"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full bg-gradient-to-br from-amber-400 to-red-600 border border-black flex items-center justify-center shadow-[0_0_8px_#ff3300]">
                <Cpu className="w-2.5 h-2.5 text-black" />
              </div>
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-black text-base sm:text-lg tracking-wider text-rose-300 drop-shadow-[0_0_10px_rgba(255,38,74,0.85)]">
                  Opnibox AI
                </span>
                <EmailImageTrigger language={language} variant="badge" />
                {isDemoMode && (
                  <span className="text-[10px] px-2 py-0.5 rounded font-mono bg-amber-950/85 text-amber-300 border border-amber-600/70">
                    {t.demoBadge}
                  </span>
                )}
              </div>
              <p className="text-[11px] sm:text-xs text-zinc-300 tracking-wide font-mono flex flex-wrap items-center gap-1 mt-0.5">
                <span>{t.subtitlePrefix}</span>
                <EmailImageTrigger language={language} variant="inline" className="text-[11px] sm:text-xs" />
              </p>
            </div>
          </div>

          {/* Right Controls: Telemetry (desktop) + Fondos Selector (always visible) + Language Switcher (always visible) */}
          <div className="flex items-center gap-2 sm:gap-3 ml-auto">
            <div className="hidden xl:flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-black/70 border border-red-600/60 text-xs font-mono text-rose-200 shadow-[0_0_12px_rgba(255,32,48,0.25)]">
              <Activity className="w-3.5 h-3.5 text-orange-400 animate-pulse" />
              <span>{frequency} Hz @ 1.618 (☆)(♡)(⁰)</span>
            </div>

            {/* Visible "Fondos" Background Selector */}
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                id="fondos-selector-btn"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-haspopup="listbox"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/80 hover:bg-red-950/70 border border-red-500/75 text-xs font-mono font-semibold text-zinc-100 transition-all shadow-[0_0_12px_rgba(255,36,56,0.35)] cursor-pointer"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{
                    backgroundColor: activeThemeMeta.swatch,
                    boxShadow: `0 0 8px ${activeThemeMeta.glow}`,
                  }}
                />
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{t.backgroundsBtn}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-rose-300 transition-transform duration-150 ${
                    menuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {menuOpen && (
                <div
                  role="listbox"
                  aria-label={t.backgroundsTitle}
                  className="absolute right-0 mt-2 w-72 rounded-xl bg-[#0e0609]/95 backdrop-blur-xl border border-red-500/80 shadow-[0_0_28px_rgba(255,32,56,0.5)] p-2 z-50"
                >
                  <div className="px-2.5 py-1.5 border-b border-red-950/90 mb-1.5 flex items-center justify-between">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-rose-200 font-bold">
                      {t.backgroundsTitle}
                    </span>
                    {reducedMotion && (
                      <span className="text-[10px] font-mono text-amber-300">
                        {t.reducedMotionNote}
                      </span>
                    )}
                  </div>

                  <div className="space-y-1">
                    {BACKGROUND_THEMES.map((item) => {
                      const copy = getThemeCopy(item.id);
                      const selected = item.id === bgTheme;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="option"
                          aria-selected={selected}
                          onClick={() => {
                            setBgTheme(item.id);
                            setMenuOpen(false);
                          }}
                          className={`w-full text-left px-2.5 py-2 rounded-lg flex items-start gap-3 transition-all cursor-pointer border ${
                            selected
                              ? 'bg-red-950/80 border-red-500/80 text-white shadow-[0_0_12px_rgba(255,30,50,0.3)]'
                              : 'bg-transparent border-transparent hover:bg-red-950/40 text-zinc-300'
                          }`}
                        >
                          <span
                            className="w-4 h-4 rounded-md mt-0.5 shrink-0 border border-white/25"
                            style={{
                              backgroundColor: item.swatch,
                              boxShadow: `0 0 10px ${item.glow}`,
                            }}
                          />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-mono font-bold leading-snug flex items-center justify-between gap-2">
                              <span className="truncate">{copy.name}</span>
                              {selected && <Check className="w-3.5 h-3.5 text-amber-300 shrink-0" />}
                            </div>
                            <p className="text-[11px] text-zinc-400 leading-tight mt-0.5">
                              {copy.desc}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Language Switcher */}
            <div className="flex items-center bg-black/80 border border-red-600/70 rounded-lg p-0.5 shadow-[0_0_10px_rgba(255,30,48,0.28)]">
              <button
                type="button"
                onClick={() => setLanguage('es')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all flex items-center space-x-1 cursor-pointer ${
                  language === 'es'
                    ? 'flame-btn text-white font-bold'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <span>ES</span>
              </button>
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`px-2.5 py-1 text-xs font-medium rounded-md transition-all flex items-center space-x-1 cursor-pointer ${
                  language === 'en'
                    ? 'flame-btn text-white font-bold'
                    : 'text-zinc-300 hover:text-white'
                }`}
              >
                <span>EN</span>
              </button>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex space-x-1.5 overflow-x-auto pb-3 pt-1 scrollbar-none" aria-label="Primary">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-3.5 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'flame-btn text-white font-bold'
                    : 'text-zinc-200 bg-black/65 hover:bg-red-950/60 hover:text-rose-200 border border-red-800/60'
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-amber-200' : 'text-rose-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
