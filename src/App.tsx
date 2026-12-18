/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import {
  BackgroundThemeId,
  MotherboardBackground,
  getSavedBackgroundTheme,
  saveBackgroundTheme,
} from './components/MotherboardBackground';
import { Header } from './components/Header';
import { DemoReason, SkanerStudio } from './components/SkanerStudio';
import { CodeComparator } from './components/CodeComparator';
import { LivePlayground } from './components/LivePlayground';
import { ComparisonMatrix } from './components/ComparisonMatrix';
import { DecisionAdvisor } from './components/DecisionAdvisor';
import { MigrationGuide } from './components/MigrationGuide';
import { RegionAndFreeTier } from './components/RegionAndFreeTier';
import { EmailImageTrigger } from './components/EmailImageTrigger';
import { Language } from './i18n';
import { Cpu } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('studio');
  const [language, setLanguage] = useState<Language>('es');
  const [bgTheme, setBgThemeState] = useState<BackgroundThemeId>(() => getSavedBackgroundTheme());
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoReason, setDemoReason] = useState<DemoReason>(null);

  const handleSetBgTheme = (next: BackgroundThemeId) => {
    setBgThemeState(next);
    saveBackgroundTheme(next);
  };

  const handleDemoFallback = (reason: Exclude<DemoReason, null>) => {
    setIsDemoMode(true);
    setDemoReason(reason);
  };

  useEffect(() => {
    let active = true;
    fetch('/api/status')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        if (data.mode === 'demo' || !data.hasApiKey) {
          setIsDemoMode(true);
          setDemoReason('no_key');
        }
      })
      .catch(() => {
        if (!active) return;
        setIsDemoMode(true);
        setDemoReason('error');
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-zinc-100 font-sans relative flex flex-col selection:bg-rose-600 selection:text-white">
      {/* Animated Neon Matrix-Style Background */}
      <MotherboardBackground theme={bgTheme} />

      {/* Header & Navigation with visible Fondos selector */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        language={language}
        setLanguage={setLanguage}
        bgTheme={bgTheme}
        setBgTheme={handleSetBgTheme}
        isDemoMode={isDemoMode}
      />

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        {activeTab === 'studio' && (
          <SkanerStudio
            language={language}
            isDemoMode={isDemoMode}
            demoReason={demoReason}
            onDemoFallback={handleDemoFallback}
          />
        )}
        {activeTab === 'comparator' && <CodeComparator language={language} />}
        {activeTab === 'playground' && (
          <LivePlayground
            language={language}
            isDemoMode={isDemoMode}
            demoReason={demoReason}
            onDemoFallback={handleDemoFallback}
          />
        )}
        {activeTab === 'matrix' && <ComparisonMatrix language={language} />}
        {activeTab === 'advisor' && <DecisionAdvisor language={language} />}
        {activeTab === 'migration' && <MigrationGuide language={language} />}
        {activeTab === 'region' && <RegionAndFreeTier language={language} />}
      </main>

      {/* Clean, fiery neon Footer */}
      <footer className="relative z-10 border-t border-red-600/70 bg-[#0d0508]/90 backdrop-blur-md py-6 mt-12 shadow-[0_-4px_24px_rgba(255,32,56,0.25)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs font-mono text-zinc-300">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            <Cpu className="w-4 h-4 text-orange-400 shrink-0" />
            <span className="text-rose-300 font-bold tracking-wide">Opnibox AI</span>
            <span className="text-zinc-600">·</span>
            <EmailImageTrigger language={language} variant="inline" className="text-xs" />
          </div>
          <div className="text-[11px] text-zinc-400 tracking-wide">
            466.16 Hz @ 1.618 (☆)(♡)(⁰)
          </div>
        </div>
      </footer>
    </div>
  );
}
