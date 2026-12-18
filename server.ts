import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
app.use(express.json({ limit: '1mb' }));

const PORT = Number(process.env.PORT) || 3000;

function getApiKey(): string {
  const raw = (process.env.GEMINI_API_KEY || '').trim();
  if (!raw || raw === 'MY_GEMINI_API_KEY') return '';
  return raw;
}

function createLocalDemoResponse(params: {
  prompt: string;
  model: string;
  temperature: number;
  reasoningLevel?: string;
  language?: string;
  reason: 'no_key' | 'quota' | 'error';
}): string {
  const { prompt, model, temperature, reasoningLevel = 'auto', language = 'es', reason } = params;
  const snippet = prompt.trim().slice(0, 180);

  if (language === 'en') {
    const reasonLabel =
      reason === 'no_key'
        ? 'No Gemini API key configured'
        : reason === 'quota'
          ? 'Free-tier quota or rate limit reached'
          : 'Upstream AI endpoint temporarily unavailable';

    return [
      `[LOCAL DEMO MODE — ${reasonLabel}]`,
      `• Node Status: ACTIVE @ 466.16 Hz / φ 1.618 (☆)(♡)(⁰) · Model profile: ${model}`,
      `• Parameters: temperature=${temperature} · reasoning=${reasoningLevel.toUpperCase()}`,
      `• Input Parsed: "${snippet}${prompt.length > 180 ? '…' : ''}"`,
      '',
      'Structured Local Analysis:',
      '• Architecture Layer: Express proxy + Vite SPA active with host checks enabled for preview domains.',
      '• Signal Routing: Simulated ga_meta@muse.ai (Opnibox AI) telemetry pipeline validated with zero external billing required.',
      '• Recommended Action: Continue testing prompts, snippets, and matrix comparisons offline; connect a free-tier GEMINI_API_KEY later when ready for live cloud inference.',
    ].join('\n');
  }

  const reasonLabel =
    reason === 'no_key'
      ? 'Sin clave GEMINI_API_KEY configurada'
      : reason === 'quota'
        ? 'Cuota o límite gratuito alcanzado'
        : 'Servicio de IA temporalmente no disponible';

  return [
    `[MODO DEMO LOCAL — ${reasonLabel}]`,
    `• Estado del Nodo: ACTIVE @ 466.16 Hz / φ 1.618 (☆)(♡)(⁰) · Perfil: ${model}`,
    `• Parámetros: temperatura=${temperature} · razonamiento=${reasoningLevel.toUpperCase()}`,
    `• Entrada analizada: "${snippet}${prompt.length > 180 ? '…' : ''}"`,
    '',
    'Análisis Estructurado Local:',
    '• Capa de Arquitectura: Proxy Express + Vite SPA activos con acceso habilitado para el dominio de vista previa.',
    '• Enrutamiento de Señal: Flujo ga_meta@muse.ai (Opnibox AI) simulado localmente sin facturación ni clave de pago.',
    '• Siguiente Paso: Puedes seguir probando prompts, fragmentos de código y comparativas en modo local; cuando haya clave/cuota gratuita disponible, la inferencia en la nube se activará automáticamente.',
  ].join('\n');
}

function isQuotaOrAuthError(error: unknown): 'quota' | 'no_key' | 'error' {
  const err = error as { status?: number; code?: number; message?: string } | null;
  const msg = String(err?.message || '').toLowerCase();
  const status = Number(err?.status || err?.code || 0);

  if (status === 429 || msg.includes('quota') || msg.includes('resource_exhausted') || msg.includes('rate limit')) {
    return 'quota';
  }
  if (
    status === 401 ||
    status === 403 ||
    msg.includes('api key') ||
    msg.includes('api_key') ||
    msg.includes('permission') ||
    msg.includes('unauthenticated')
  ) {
    return 'no_key';
  }
  return 'error';
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, mode: getApiKey() ? 'live' : 'demo' });
});

app.get('/api/status', (_req, res) => {
  const hasKey = Boolean(getApiKey());
  res.json({
    mode: hasKey ? 'live' : 'demo',
    hasApiKey: hasKey,
    model: 'gemini-4-hydrogen',
  });
});

// API Route for Opnibox AI / Gemini generation (free-tier model + safe local demo fallback)
app.post('/api/generate', async (req, res) => {
  const {
    prompt,
    model = 'opnibox-3.7-flash',
    systemInstruction,
    temperature = 0.9,
    maxOutputTokens = 2048,
    reasoningLevel = 'auto',
    language = 'es',
  } = req.body || {};

  if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  const clampedTemp = Math.min(2.0, Math.max(0.0, Number(temperature) || 0.9));
  const clampedTokens = Math.min(4096, Math.max(64, Number(maxOutputTokens) || 2048));
  const apiKey = getApiKey();

  if (!apiKey) {
    return res.json({
      text: createLocalDemoResponse({
        prompt,
        model,
        temperature: clampedTemp,
        reasoningLevel,
        language,
        reason: 'no_key',
      }),
      modelUsed: model,
      status: 'demo',
      demoReason: 'no_key',
    });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: prompt,
      config: {
        systemInstruction:
          typeof systemInstruction === 'string' && systemInstruction.trim()
            ? systemInstruction
            : 'You are Opnibox AI, an advanced wise inhuman algorithm system providing deep technical analysis and structured bullet points.',
        temperature: clampedTemp,
        maxOutputTokens: clampedTokens,
      },
    });

    return res.json({
      text: response.text || 'No response generated.',
      modelUsed: model,
      status: 'live',
    });
  } catch (error: unknown) {
    const reason = isQuotaOrAuthError(error);
    console.warn(`[Opnibox AI] Falling back to local demo mode (${reason}):`, (error as Error)?.message || error);
    return res.json({
      text: createLocalDemoResponse({
        prompt,
        model,
        temperature: clampedTemp,
        reasoningLevel,
        language,
        reason,
      }),
      modelUsed: model,
      status: 'demo',
      demoReason: reason,
    });
  }
});

async function setupServer() {
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        allowedHosts: true,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
    console.log('Vite middleware enabled for development (allowedHosts: true).');
  } else {
    const distPath = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Opnibox AI server running at http://0.0.0.0:${PORT}`);
  });
}

setupServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
