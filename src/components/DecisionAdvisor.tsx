import React, { useState } from 'react';
import { Compass, Sparkles } from 'lucide-react';
import { Language, translations } from '../i18n';
import { EmailImageTrigger } from './EmailImageTrigger';

interface DecisionAdvisorProps {
  language: Language;
}

export const DecisionAdvisor: React.FC<DecisionAdvisorProps> = ({ language }) => {
  const t = translations[language];
  const [projectType, setProjectType] = useState<'enterprise' | 'startup' | 'research'>('enterprise');
  const [speedNeed, setSpeedNeed] = useState<'ultra' | 'standard'>('ultra');
  const [recommendation, setRecommendation] = useState<string | null>(null);

  const handleAdvise = () => {
    if (projectType === 'enterprise' && speedNeed === 'ultra') {
      setRecommendation(
        language === 'es'
          ? 'Recomendación Opnibox AI: Utilizar el modelo opnibox-3.7-flash con frecuencia cuántica de 466.16 Hz y socket LGA-466 para rendimiento máximo empresarial.'
          : 'Opnibox AI Recommendation: Deploy opnibox-3.7-flash model with 466.16 Hz quantum frequency and LGA-466 socket for maximum enterprise throughput.'
      );
    } else {
      setRecommendation(
        language === 'es'
          ? 'Recomendación Opnibox AI: Utilizar opnibox-ai-1.0 con temperatura 1.618 para razonamiento inhumano óptimo y escalabilidad en nube.'
          : 'Opnibox AI Recommendation: Use opnibox-ai-1.0 with temperature 1.618 for optimal inhuman reasoning and cloud scalability.'
      );
    }
  };

  return (
    <div className="space-y-7">
      <div className="flame-panel p-6">
        <div className="flex items-center space-x-3 mb-2">
          <Compass className="w-6 h-6 text-orange-400" />
          <h2 className="text-xl font-bold text-white tracking-wide">{t.advisorTab}</h2>
        </div>
        <p className="text-sm text-zinc-200 font-mono flex flex-wrap items-center gap-1.5">
          <span>
            {language === 'es'
              ? 'Asistente de decisiones arquitectónicas basado en IA para elegir la mejor configuración de Opnibox AI ('
              : 'AI-driven architectural decision advisor for selecting the optimal Opnibox AI ('}
          </span>
          <EmailImageTrigger language={language} variant="inline" className="text-sm" />
          <span>).</span>
        </p>
      </div>

      <div className="flame-panel p-6 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="block text-xs font-mono text-zinc-200">
              {language === 'es' ? 'Tipo de Proyecto' : 'Project Type'}
            </label>
            <select
              value={projectType}
              onChange={(e) => setProjectType(e.target.value as 'enterprise' | 'startup' | 'research')}
              className="w-full min-h-[44px] leading-normal bg-black/80 border border-red-500/70 rounded-xl px-3 py-2.5 text-xs font-mono text-zinc-100 focus:outline-none focus:border-amber-400 cursor-pointer"
            >
              <option value="enterprise">Enterprise Core</option>
              <option value="startup">Startup Scale</option>
              <option value="research">Research Inhuman Lab</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="block text-xs font-mono text-zinc-200">
              {language === 'es' ? 'Requisito de Velocidad' : 'Speed Requirement'}
            </label>
            <select
              value={speedNeed}
              onChange={(e) => setSpeedNeed(e.target.value as 'ultra' | 'standard')}
              className="w-full min-h-[44px] leading-normal bg-black/80 border border-red-500/70 rounded-xl px-3 py-2.5 text-xs font-mono text-zinc-100 focus:outline-none focus:border-amber-400 cursor-pointer"
            >
              <option value="ultra">Ultra-Fast (466.16 Hz)</option>
              <option value="standard">Standard Fast</option>
            </select>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdvise}
          className="flame-btn px-6 py-3 rounded-xl text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
        >
          {language === 'es' ? 'Obtener Recomendación' : 'Get Recommendation'}
        </button>

        {recommendation && (
          <div className="bg-black/82 border border-red-500/70 rounded-2xl p-6 shadow-2xl space-y-3">
            <div className="flex items-center space-x-2 text-xs font-mono text-rose-300 font-bold border-b border-red-900 pb-2">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span>{language === 'es' ? 'Resultado del Asesor' : 'Advisor Result'}</span>
            </div>
            <p className="text-xs font-mono text-zinc-100 leading-relaxed">{recommendation}</p>
          </div>
        )}
      </div>
    </div>
  );
};
