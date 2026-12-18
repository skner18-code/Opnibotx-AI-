import React, { useState } from 'react';
import { Sliders, Globe, DollarSign } from 'lucide-react';
import { Language, translations } from '../i18n';

interface RegionAndFreeTierProps {
  language: Language;
}

export const RegionAndFreeTier: React.FC<RegionAndFreeTierProps> = ({ language }) => {
  const t = translations[language];
  const [tokens, setTokens] = useState(1000000);
  const [region, setRegion] = useState('es-central-01');

  const estimatedCost = (tokens / 1000000) * 0.075;

  return (
    <div className="space-y-7">
      <div className="flame-panel p-6">
        <div className="flex items-center space-x-3 mb-2">
          <Sliders className="w-6 h-6 text-orange-400" />
          <h2 className="text-xl font-bold text-white tracking-wide">{t.regionTitle}</h2>
        </div>
        <p className="text-sm text-zinc-200 font-mono">{t.regionDesc}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
        {/* Region Selector */}
        <div className="flame-panel p-6 space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-rose-300 font-bold flex items-center space-x-2">
            <Globe className="w-4 h-4 text-orange-400" />
            <span>{language === 'es' ? 'Selección de Región' : 'Region Selection'}</span>
          </h3>
          <select
            value={region}
            onChange={(e) => setRegion(e.target.value)}
            className="w-full min-h-[44px] leading-normal bg-black/80 border border-red-500/70 rounded-xl px-3 py-3 text-xs font-mono text-zinc-100 focus:outline-none focus:border-amber-400 cursor-pointer"
          >
            <option value="es-central-01">ES-Central-01 (Primary Neural Hub)</option>
            <option value="us-central-1">US-Central-1 (Global Edge)</option>
            <option value="eu-west-1">EU-West-1 (Quantum Mesh)</option>
          </select>
          <p className="text-[11px] font-mono text-zinc-300">
            {language === 'es'
              ? 'Latencia ultra baja con balanceo de carga cuántico a 466.16 Hz.'
              : 'Ultra-low latency with quantum load balancing at 466.16 Hz.'}
          </p>
        </div>

        {/* Quota Calculator */}
        <div className="flame-panel p-6 space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-rose-300 font-bold flex items-center space-x-2">
            <DollarSign className="w-4 h-4 text-orange-400" />
            <span>{t.calculateQuota}</span>
          </h3>

          <div className="space-y-2">
            <div className="flex justify-between text-xs font-mono">
              <span className="text-zinc-200">{t.tokensUsed}</span>
              <span className="text-amber-300 font-bold tabular-nums">
                {tokens.toLocaleString()} tokens
              </span>
            </div>
            <div className="py-1">
              <input
                type="range"
                min="100000"
                max="50000000"
                step="100000"
                value={tokens}
                onChange={(e) => setTokens(parseInt(e.target.value))}
                className="opnibox-range"
              />
            </div>
          </div>

          <div className="p-4 bg-black/82 border border-red-500/70 rounded-xl space-y-1">
            <div className="text-[11px] font-mono text-zinc-300">{t.estimatedCost}</div>
            <div className="text-lg font-mono font-bold text-rose-300">
              ${estimatedCost.toFixed(3)} / mo
            </div>
            <div className="text-[10px] font-mono text-emerald-400">
              Free Tier: 1.5M tokens/mo included
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
