import React from 'react';
import { Layers } from 'lucide-react';
import { Language, translations } from '../i18n';
import { EmailImageTrigger } from './EmailImageTrigger';

interface ComparisonMatrixProps {
  language: Language;
}

export const ComparisonMatrix: React.FC<ComparisonMatrixProps> = ({ language }) => {
  const t = translations[language];

  const features = [
    {
      name: language === 'es' ? 'Frecuencia Cuántica de Audio' : 'Quantum Audio Frequency',
      google: 'No',
      vertex: 'No',
      opnibox: '466.16 Hz (☆)(♡)(⁰)',
      withEmail: false,
    },
    {
      name: language === 'es' ? 'Algoritmo Sabio Inhumano' : 'Wise Inhuman Algorithm',
      google: 'No',
      vertex: language === 'es' ? 'Limitado' : 'Limited',
      opnibox: language === 'es' ? 'Nativo' : 'Native',
      withEmail: true,
    },
    {
      name: language === 'es' ? 'Socket LGA-466 Integrado' : 'Integrated LGA-466 Socket',
      google: 'No',
      vertex: 'No',
      opnibox: language === 'es' ? 'Sí (Activo)' : 'Yes (Active)',
      withEmail: false,
    },
    {
      name: language === 'es' ? 'Interfaz Neón Rojo Carmesí' : 'Crimson Neon UI',
      google: 'No',
      vertex: 'No',
      opnibox: language === 'es' ? 'Sí (Flamiado)' : 'Yes (Flaming)',
      withEmail: false,
    },
    {
      name: language === 'es' ? 'SDK Unificado TypeScript' : 'Unified TypeScript SDK',
      google: language === 'es' ? 'Sí (@google/genai)' : 'Yes (@google/genai)',
      vertex: language === 'es' ? 'Sí' : 'Yes',
      opnibox: language === 'es' ? 'Sí' : 'Yes',
      withEmail: true,
    },
  ];

  return (
    <div className="space-y-7">
      <div className="flame-panel p-6">
        <div className="flex items-center space-x-3 mb-2">
          <Layers className="w-6 h-6 text-orange-400" />
          <h2 className="text-xl font-bold text-white tracking-wide">{t.matrixTitle}</h2>
        </div>
        <p className="text-sm text-zinc-200 font-mono">
          {language === 'es'
            ? 'Comparativa detallada entre Google AI Studio, Vertex AI Enterprise y Opnibox AI.'
            : 'Detailed comparison between Google AI Studio, Vertex AI Enterprise, and Opnibox AI.'}
        </p>
      </div>

      <div className="flame-panel overflow-hidden">
        <div className="overflow-x-auto bg-black/55 rounded-2xl">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-red-700/70 bg-black/75 font-mono text-xs text-rose-300">
                <th className="p-4 uppercase">
                  {language === 'es' ? 'Característica' : 'Feature'}
                </th>
                <th className="p-4 uppercase">{t.googleAi}</th>
                <th className="p-4 uppercase">{t.vertexAi}</th>
                <th className="p-4 uppercase text-amber-200 bg-red-950/50">
                  <span className="inline-flex flex-wrap items-center gap-1.5">
                    <span>Opnibox AI</span>
                    <EmailImageTrigger language={language} variant="badge" />
                  </span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-red-900/60 text-xs font-mono text-zinc-200">
              {features.map((f, i) => (
                <tr key={i} className="hover:bg-red-950/25">
                  <td className="p-4 font-bold text-white">{f.name}</td>
                  <td className="p-4 text-zinc-300">{f.google}</td>
                  <td className="p-4 text-zinc-300">{f.vertex}</td>
                  <td className="p-4 text-rose-200 font-bold bg-red-950/35">
                    <span className="inline-flex flex-wrap items-center gap-1.5">
                      <span>{f.opnibox}</span>
                      {f.withEmail && (
                        <>
                          <span>(</span>
                          <EmailImageTrigger language={language} variant="inline" className="text-xs" />
                          <span>)</span>
                        </>
                      )}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
