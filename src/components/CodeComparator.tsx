import React, { useState } from 'react';
import { Code, Copy, Check } from 'lucide-react';
import { Language, translations } from '../i18n';
import { EmailImageTrigger } from './EmailImageTrigger';

interface CodeComparatorProps {
  language: Language;
}

export const CodeComparator: React.FC<CodeComparatorProps> = ({ language }) => {
  const t = translations[language];
  const [activeSubTab, setActiveSubTab] = useState<'ts' | 'py' | 'curl' | 'json'>('ts');
  const [copied, setCopied] = useState(false);

  const snippets = {
    ts: `import { GoogleGenAI } from '@google/genai';

// Initialize Opnibox AI (ga_meta@muse.ai) Client
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function runOpniboxInference() {
  const response = await ai.models.generateContent({
    model: 'opnibox-3.7-flash',
    contents: 'Analyze neural telemetry at 466.16 Hz (☆)(♡)(⁰)',
    config: {
      systemInstruction: 'You are Opnibox AI wise inhuman algorithm.',
      temperature: 1.618,
    }
  });
  console.log(response.text);
}

runOpniboxInference();`,
    py: `from google import genai
import os

# Initialize Opnibox AI client (ga_meta@muse.ai)
client = genai.Client(api_key=os.environ.get("GEMINI_API_KEY"))

response = client.models.generate_content(
    model="opnibox-3.7-flash",
    contents="Analyze neural telemetry at 466.16 Hz",
    config={
        "system_instruction": "You are Opnibox AI wise inhuman algorithm.",
        "temperature": 1.618
    }
)

print(response.text)`,
    curl: `curl "https://generativelanguage.googleapis.com/v1beta/models/opnibox-3.7-flash:generateContent?key=$GEMINI_API_KEY" \\
  -H 'Content-Type: application/json' \\
  -d '{
    "contents": [{"parts":[{"text": "Analyze neural telemetry at 466.16 Hz"}]}],
    "systemInstruction": {"parts":[{"text": "You are Opnibox AI wise inhuman algorithm."}]}
  }'`,
    json: `{
  "protocol": "OPNIBOX-AI 3.7",
  "contact": "ga_meta@muse.ai",
  "node": "ACTIVE",
  "region": "es-central-01",
  "model": "opnibox-3.7-flash",
  "temperature": 1.618,
  "telemetry": {
    "frequency_hz": 466.16,
    "symbols": ["☆", "♡", "⁰"]
  }
}`,
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(snippets[activeSubTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-7">
      <div className="flame-panel p-6">
        <div className="flex flex-wrap items-center gap-3 mb-2">
          <Code className="w-6 h-6 text-orange-400" />
          <h2 className="text-xl font-bold text-white tracking-wide">{t.codeTitle}</h2>
          <EmailImageTrigger language={language} variant="badge" />
        </div>
        <p className="text-sm text-zinc-200 font-mono flex flex-wrap items-center gap-1.5">
          <span>
            {language === 'es'
              ? 'Fragmentos de código listos para producción para TypeScript ('
              : 'Production-ready code snippets for TypeScript ('}
          </span>
          <EmailImageTrigger language={language} variant="inline" className="text-sm" />
          <span>
            {language === 'es'
              ? '), Python, cURL y protocolo JSON.'
              : '), Python, cURL, and JSON protocol.'}
          </span>
        </p>
      </div>

      <div className="flame-panel p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-red-800/70 pb-4">
          <div className="flex flex-wrap gap-2">
            {(['ts', 'py', 'curl', 'json'] as const).map((tab) => (
              <button
                type="button"
                key={tab}
                onClick={() => setActiveSubTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-mono uppercase tracking-wider transition-all cursor-pointer ${
                  activeSubTab === tab
                    ? 'flame-btn text-white font-bold'
                    : 'bg-black/70 text-zinc-200 hover:text-white border border-red-800/70 hover:border-red-500'
                }`}
              >
                {tab === 'ts' && t.tsTab}
                {tab === 'py' && t.pyTab}
                {tab === 'curl' && t.curlTab}
                {tab === 'json' && t.jsonTab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-black/75 hover:bg-red-950/80 border border-red-500/70 text-xs font-mono text-rose-200 transition-all cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
            <span>{copied ? t.copied : t.copySnippet}</span>
          </button>
        </div>

        <div className="bg-black/88 border border-red-600/60 rounded-xl p-5 overflow-x-auto shadow-inner">
          <pre className="text-xs font-mono text-rose-200 leading-relaxed">
            <code>{snippets[activeSubTab]}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
