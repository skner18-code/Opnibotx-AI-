import React, { useState } from 'react';
import {
  Terminal,
  Send,
  Cpu,
  Sparkles,
  Copy,
  Check,
  Sliders,
  RefreshCw,
  AlertCircle,
  Info,
} from 'lucide-react';
import { Language, translations } from '../i18n';
import { EmailImageTrigger } from './EmailImageTrigger';

export type DemoReason = 'no_key' | 'quota' | 'error' | null;

interface SkanerStudioProps {
  language: Language;
  isDemoMode: boolean;
  demoReason: DemoReason;
  onDemoFallback: (reason: Exclude<DemoReason, null>) => void;
}

export const SkanerStudio: React.FC<SkanerStudioProps> = ({
  language,
  isDemoMode,
  demoReason,
  onDemoFallback,
}) => {
  const t = translations[language];

  const [model, setModel] = useState('opnibox-3.7-flash');
  const [temperature, setTemperature] = useState(0.9);
  const [reasoningLevel, setReasoningLevel] = useState('auto');
  const [systemInstruction, setSystemInstruction] = useState(
    language === 'es'
      ? 'Eres Opnibox AI, un algoritmo sabio e inhumano hiper-avanzado. Proporciona análisis profundos estructurados en viñetas con precisión cuántica (466.16 Hz).'
      : 'You are Opnibox AI, a hyper-advanced wise inhuman algorithm system. Provide deep technical analysis structured in bullet points with quantum precision (466.16 Hz).'
  );
  const [prompt, setPrompt] = useState(
    language === 'es'
      ? 'Analiza el protocolo de arquitectura neuronal de alta velocidad para el nodo ACTIVE ga_meta@muse.ai.'
      : 'Analyze the high-speed neural architecture protocol for the ACTIVE node ga_meta@muse.ai.'
  );
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [responseWasDemo, setResponseWasDemo] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const demoMessage =
    demoReason === 'quota'
      ? t.demoNoticeQuota
      : demoReason === 'error'
        ? t.demoNoticeError
        : t.demoNoticeNoKey;

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    setResponse(null);
    setResponseWasDemo(false);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt,
          model,
          systemInstruction,
          temperature: Number(temperature),
          maxOutputTokens: 2048,
          reasoningLevel,
          language,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate response');
      }

      if (data.status === 'demo') {
        setResponseWasDemo(true);
        onDemoFallback(data.demoReason || 'no_key');
      }

      setResponse(data.text);
    } catch (err: unknown) {
      const msg = (err as Error)?.message || 'Error connecting to Opnibox AI neural core.';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (response) {
      navigator.clipboard.writeText(response);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="space-y-7">
      {/* Top Banner — Flaming Red Neon Panel with embedded portrait artwork */}
      <div className="flame-panel p-6">
        <div className="flex items-center space-x-3 mb-2">
          <Terminal className="w-6 h-6 text-orange-400 shrink-0 drop-shadow-[0_0_8px_rgba(255,100,20,0.85)]" />
          <h2 className="text-xl font-bold text-white tracking-wide drop-shadow-[0_0_10px_rgba(255,40,70,0.55)]">
            {t.consoleTitle}
          </h2>
        </div>
        <p className="text-sm text-zinc-200 font-mono leading-relaxed flex flex-wrap items-center gap-1.5">
          <span>
            {language === 'es'
              ? 'Entorno de desarrollo cuántico con capacidades de razonamiento inhumano e integración directa con'
              : 'Quantum developer environment featuring inhuman reasoning capabilities and direct integration with'}
          </span>
          <EmailImageTrigger language={language} variant="inline" className="text-sm" />
          <span>.</span>
        </p>
      </div>

      {/* Clear Demo / Local Mode Notice (no billing or paid key prompt) */}
      {isDemoMode && (
        <div
          role="status"
          className="bg-amber-950/60 border border-amber-500/70 rounded-xl px-4 py-3 flex items-start gap-3 text-amber-100 backdrop-blur-sm shadow-[0_0_18px_rgba(245,158,11,0.22)]"
        >
          <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
          <div className="text-xs font-mono leading-relaxed">
            <span className="font-bold text-amber-300">{t.demoNoticeTitle}: </span>
            <span className="text-amber-100/90">{demoMessage}</span>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
        {/* Left Config Panel */}
        <div className="lg:col-span-1 flame-panel p-6 space-y-6">
          <h3 className="text-sm font-mono uppercase tracking-wider text-rose-300 flex items-center space-x-2 font-bold">
            <Sliders className="w-4 h-4 text-orange-400" />
            <span>{language === 'es' ? 'Parámetros del Sistema' : 'System Parameters'}</span>
          </h3>

          {/* Model Selection */}
          <div className="space-y-2">
            <label htmlFor="model-select" className="block text-xs font-mono text-zinc-200">
              {t.modelSelect}
            </label>
            <select
              id="model-select"
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full min-h-[44px] leading-normal bg-black/80 border border-red-500/70 rounded-xl px-3 py-2.5 text-xs font-mono text-zinc-100 focus:outline-none focus:border-amber-400 shadow-[0_0_12px_rgba(255,32,56,0.25)] cursor-pointer"
            >
              <option value="opnibox-3.7-flash">opnibox-3.7-flash (Default Neural)</option>
              <option value="opnibox-ai-1.0">opnibox-ai-1.0 (Wise Inhuman Core)</option>
            </select>
          </div>

          {/* Temperature Slider */}
          <div className="space-y-2.5">
            <div className="flex justify-between items-center text-xs font-mono">
              <label htmlFor="temp-slider" className="text-zinc-200">
                {t.temperature}
              </label>
              <span className="text-amber-300 font-bold tabular-nums">{temperature.toFixed(1)}</span>
            </div>
            <div className="py-1">
              <input
                id="temp-slider"
                type="range"
                min="0.1"
                max="2.0"
                step="0.1"
                value={temperature}
                onChange={(e) => setTemperature(parseFloat(e.target.value))}
                className="opnibox-range"
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-zinc-300">
              <span>0.1 (Preciso)</span>
              <span>0.9 (Estándar)</span>
              <span>1.618 (Inhumano)</span>
            </div>
          </div>

          {/* Reasoning Level */}
          <div className="space-y-2">
            <span className="block text-xs font-mono text-zinc-200">{t.reasoningLevel}</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setReasoningLevel('auto')}
                className={`py-2.5 px-3 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                  reasoningLevel === 'auto'
                    ? 'flame-btn text-white'
                    : 'bg-black/70 text-zinc-200 border border-red-800/70 hover:border-red-500'
                }`}
              >
                AUTO
              </button>
              <button
                type="button"
                onClick={() => setReasoningLevel('inhuman')}
                className={`py-2.5 px-3 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                  reasoningLevel === 'inhuman'
                    ? 'flame-btn text-white'
                    : 'bg-black/70 text-zinc-200 border border-red-800/70 hover:border-red-500'
                }`}
              >
                INHUMAN (☆)
              </button>
            </div>
          </div>

          {/* System Instruction */}
          <div className="space-y-2">
            <label htmlFor="sys-instruction" className="block text-xs font-mono text-zinc-200">
              {t.systemInstruction}
            </label>
            <textarea
              id="sys-instruction"
              rows={4}
              value={systemInstruction}
              onChange={(e) => setSystemInstruction(e.target.value)}
              className="w-full bg-black/80 border border-red-500/65 rounded-xl p-3 text-xs font-mono text-zinc-100 leading-relaxed focus:outline-none focus:border-amber-400 resize-y shadow-inner"
            />
          </div>
        </div>

        {/* Right Input & Response Panel */}
        <div className="lg:col-span-2 space-y-7">
          <div className="flame-panel p-6 space-y-4">
            <label
              htmlFor="prompt-input"
              className="text-xs font-mono uppercase tracking-wider text-rose-300 font-bold flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span>{t.promptLabel}</span>
            </label>
            <textarea
              id="prompt-input"
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={
                language === 'es' ? 'Escribe tu prompt aquí...' : 'Enter your prompt here...'
              }
              className="w-full bg-black/80 border border-red-500/65 rounded-xl p-4 text-sm font-mono text-zinc-100 leading-relaxed focus:outline-none focus:border-amber-400 shadow-inner"
            />
            <div className="flex justify-end">
              <button
                type="button"
                onClick={handleGenerate}
                disabled={loading}
                className="flame-btn flex items-center space-x-2 px-6 py-3 rounded-xl text-white font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-50 cursor-pointer"
              >
                {loading ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{t.generating}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>{t.generateBtn}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Error Banner */}
          {error && (
            <div className="bg-red-950/70 border border-red-500 rounded-2xl p-4 flex items-center space-x-3 text-red-100 text-xs font-mono shadow-[0_0_20px_rgba(255,30,30,0.4)]">
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Response Output */}
          {response && (
            <div className="flame-panel-dark p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-red-800/70 pb-3">
                <div className="flex items-center space-x-2">
                  <Cpu className="w-4 h-4 text-orange-400" />
                  <span className="text-xs font-mono uppercase tracking-wider text-rose-300 font-bold">
                    {t.responseTitle} ({model})
                  </span>
                  {responseWasDemo && (
                    <span className="text-[10px] px-2 py-0.5 rounded font-mono bg-amber-950/85 text-amber-300 border border-amber-600/70">
                      {t.demoBadge}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-black/75 hover:bg-red-950/80 border border-red-500/70 text-xs font-mono text-rose-200 transition-all cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-green-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? t.copied : t.copySnippet}</span>
                </button>
              </div>

              <div className="text-sm font-mono text-zinc-100 whitespace-pre-wrap leading-relaxed break-words bg-black/55 rounded-xl p-4 border border-red-950/70">
                {response}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
