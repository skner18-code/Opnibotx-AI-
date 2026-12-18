import React, { useState } from 'react';
import { PlayCircle, Cpu, CheckCircle2, Info } from 'lucide-react';
import { Language, translations } from '../i18n';
import { DemoReason } from './SkanerStudio';
import { EmailImageTrigger } from './EmailImageTrigger';

interface LivePlaygroundProps {
  language: Language;
  isDemoMode: boolean;
  demoReason: DemoReason;
  onDemoFallback: (reason: Exclude<DemoReason, null>) => void;
}

export const LivePlayground: React.FC<LivePlaygroundProps> = ({
  language,
  isDemoMode,
  demoReason,
  onDemoFallback,
}) => {
  const t = translations[language];
  const [selectedPromptId, setSelectedPromptId] = useState(1);
  const [customPrompt, setCustomPrompt] = useState('');
  const [output, setOutput] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const presets = [
    {
      id: 1,
      title: language === 'es' ? 'Diagnóstico de Nodo Cuántico' : 'Quantum Node Diagnostics',
      prompt:
        language === 'es'
          ? 'Ejecutar diagnóstico completo del nodo ACTIVE ga_meta@muse.ai a 466.16 Hz.'
          : 'Run full diagnostics of ACTIVE node ga_meta@muse.ai at 466.16 Hz.',
    },
    {
      id: 2,
      title: language === 'es' ? 'Optimización Inhumana' : 'Inhuman Optimization',
      prompt:
        language === 'es'
          ? 'Optimizar el bus de comunicación neuronal con factor armónico 1.618 (☆)(♡)(⁰).'
          : 'Optimize neural communication bus with harmonic factor 1.618 (☆)(♡)(⁰).',
    },
    {
      id: 3,
      title: language === 'es' ? 'Auditoría de Seguridad Lógica' : 'Logical Security Audit',
      prompt:
        language === 'es'
          ? 'Auditar protocolos de cifrado y aislamiento de socket LGA-466.'
          : 'Audit encryption protocols and LGA-466 socket isolation.',
    },
  ];

  const handleRun = async (textToRun: string) => {
    setLoading(true);
    setOutput(null);
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: textToRun,
          model: 'opnibox-ai-1.0',
          temperature: 1.618,
          language,
        }),
      });
      const data = await res.json();
      if (data.status === 'demo') {
        onDemoFallback(data.demoReason || 'no_key');
      }
      setOutput(data.text);
    } catch (e: unknown) {
      setOutput(`Error: ${(e as Error)?.message || 'Request failed'}`);
    } finally {
      setLoading(false);
    }
  };

  const demoMessage =
    demoReason === 'quota'
      ? t.demoNoticeQuota
      : demoReason === 'error'
        ? t.demoNoticeError
        : t.demoNoticeNoKey;

  return (
    <div className="space-y-7">
      <div className="flame-panel p-6">
        <div className="flex items-center space-x-3 mb-2">
          <PlayCircle className="w-6 h-6 text-orange-400" />
          <h2 className="text-xl font-bold text-white tracking-wide">{t.playgroundTab}</h2>
        </div>
        <p className="text-sm text-zinc-200 font-mono flex flex-wrap items-center gap-1.5">
          <span>
            {language === 'es'
              ? 'Prueba casos de uso predefinidos de Opnibox AI ('
              : 'Test predefined Opnibox AI ('}
          </span>
          <EmailImageTrigger language={language} variant="inline" className="text-sm" />
          <span>
            {language === 'es'
              ? ') en tiempo real con respuesta estructurada.'
              : ') use cases in real-time with structured responses.'}
          </span>
        </p>
      </div>

      {isDemoMode && (
        <div
          role="status"
          className="bg-amber-950/60 border border-amber-500/70 rounded-xl px-4 py-3 flex items-start gap-3 text-amber-100 backdrop-blur-sm"
        >
          <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs font-mono leading-relaxed">
            <span className="font-bold text-amber-300">{t.demoNoticeTitle}: </span>
            <span className="text-amber-100/90">{demoMessage}</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
        <div className="space-y-4">
          <h3 className="text-xs font-mono uppercase tracking-wider text-rose-300 font-bold">
            {language === 'es' ? 'Presets de Prueba' : 'Test Presets'}
          </h3>
          {presets.map((p) => (
            <button
              type="button"
              key={p.id}
              onClick={() => {
                setSelectedPromptId(p.id);
                setCustomPrompt(p.prompt);
              }}
              className={`w-full text-left p-4 rounded-xl cursor-pointer transition-all ${
                selectedPromptId === p.id
                  ? 'flame-panel'
                  : 'flame-panel-dark opacity-85 hover:opacity-100'
              }`}
            >
              <div className="flex items-center space-x-2 text-xs font-mono font-bold text-rose-200 mb-1">
                <CheckCircle2
                  className={`w-3.5 h-3.5 ${
                    selectedPromptId === p.id ? 'text-amber-300' : 'text-zinc-500'
                  }`}
                />
                <span>{p.title}</span>
              </div>
              <p className="text-xs text-zinc-300 font-mono line-clamp-2">{p.prompt}</p>
            </button>
          ))}
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="flame-panel p-6 space-y-4">
            <label
              htmlFor="playground-prompt"
              className="block text-xs font-mono uppercase tracking-wider text-rose-300 font-bold"
            >
              {language === 'es' ? 'Prompt Activo' : 'Active Prompt'}
            </label>
            <textarea
              id="playground-prompt"
              rows={3}
              value={customPrompt || presets[0].prompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              className="w-full bg-black/80 border border-red-500/65 rounded-xl p-3 text-xs font-mono text-zinc-100 leading-relaxed focus:outline-none focus:border-amber-400"
            />
            <button
              type="button"
              onClick={() => handleRun(customPrompt || presets[0].prompt)}
              disabled={loading}
              className="flame-btn px-6 py-2.5 rounded-xl text-white font-bold text-xs uppercase tracking-wider transition-all cursor-pointer disabled:opacity-50"
            >
              {loading
                ? language === 'es'
                  ? 'Ejecutando...'
                  : 'Executing...'
                : language === 'es'
                  ? 'Ejecutar en Vivo'
                  : 'Run Live'}
            </button>
          </div>

          {output && (
            <div className="flame-panel-dark p-6 space-y-3">
              <div className="flex items-center space-x-2 text-xs font-mono text-rose-300 font-bold border-b border-red-800/70 pb-2">
                <Cpu className="w-4 h-4 text-orange-400" />
                <span>{language === 'es' ? 'Resultado del Playground' : 'Playground Output'}</span>
              </div>
              <div className="text-xs font-mono text-zinc-100 whitespace-pre-wrap leading-relaxed break-words bg-black/55 rounded-xl p-4 border border-red-950/70">
                {output}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
