export type Language = 'es' | 'en';

export const translations = {
  es: {
    title: 'Opnibox AI',
    subtitlePrefix: 'Estudio de IA de Nivel Empresarial y Portal de API para',
    studioTab: 'Consola Opnibox AI',
    comparatorTab: 'Comparador de Código',
    playgroundTab: 'Playground en Vivo',
    matrixTab: 'Matriz Comparativa',
    advisorTab: 'Asesor de Arquitectura',
    migrationTab: 'Guía de Migración',
    regionTab: 'Regiones y Cuotas',

    // Header & Background Selector
    avatarName: 'Opnibox AI Core',
    quantumFrequency: 'Frecuencia Cuántica',
    telemetryActive: 'TELEMETRÍA ARMÓNICA ACTIVA',
    backgroundsBtn: 'Fondos',
    backgroundsTitle: 'Fondo Neón Animado',
    reducedMotionNote: 'Movimiento reducido activo',
    bgOriginalName: 'Original (Tarjeta Madre)',
    bgOriginalDesc: 'PCB rojo neón LGA-466 con pulsos Matrix',
    bgMatrixName: 'Lluvia Matrix Esmeralda',
    bgMatrixDesc: 'Cascada digital verde estilo Matrix',
    bgCyanName: 'Circuitos Cian',
    bgCyanDesc: 'Buses PCB cian con paquetes de datos',
    bgVioletName: 'Olas de Datos Violeta',
    bgVioletDesc: 'Ondas armónicas 466.16 Hz en violeta',

    // Demo / Local mode
    demoBadge: 'Modo Demo Local',
    demoNoticeTitle: 'Modo demo/local activo (sin facturación ni clave de pago)',
    demoNoticeNoKey:
      'No hay una clave GEMINI_API_KEY activa en este entorno. Las respuestas se simulan localmente para que puedas probar toda la app gratis.',
    demoNoticeQuota:
      'Se alcanzó el límite o cuota gratuita de la API. La app cambió automáticamente a respuestas locales de demostración sin requerir facturación.',
    demoNoticeError:
      'El servicio de IA en la nube no respondió temporalmente. Se mostró una respuesta local de demostración.',

    // Studio Console
    consoleTitle: 'Consola Inhumana Sabia Opnibox AI',
    modelSelect: 'Modelo de Inferencia',
    temperature: 'Temperatura Cuántica',
    reasoningLevel: 'Nivel de Razonamiento',
    systemInstruction: 'Instrucción de Sistema (Algoritmo Inhumano Sabio)',
    promptLabel: 'Prompt de Entrada del Desarrollador',
    generateBtn: 'Ejecutar Inferencia',
    generating: 'Procesando en Red Neuronal...',
    responseTitle: 'Respuesta Estructurada Opnibox AI',
    copySnippet: 'Copiar Fragmento',
    copied: '¡Copiado!',

    // Code Generator & Snippets
    codeTitle: 'Generador de Código Multilenguaje',
    tsTab: 'TypeScript',
    pyTab: 'Python',
    curlTab: 'cURL',
    jsonTab: 'Protocolo JSON',

    // Matrix
    matrixTitle: 'Matriz Comparativa de Ecosistemas de IA',
    googleAi: 'Google AI Studio',
    vertexAi: 'Vertex AI Enterprise',
    opniboxAi: 'Opnibox AI (ga_meta@muse.ai)',

    // Free tier & Region
    regionTitle: 'Gestión de Regiones y Cuotas / Free Tier',
    regionDesc: 'Escala desde el nivel gratuito hasta clústeres dedicados de alta velocidad.',
    calculateQuota: 'Calcular Cuota Mensual',
    tokensUsed: 'Tokens Estimados por Mes',
    estimatedCost: 'Costo Estimado (Free Tier disponible)',
  },
  en: {
    title: 'Opnibox AI',
    subtitlePrefix: 'Enterprise-grade AI Studio & Developer Portal for',
    studioTab: 'Opnibox AI Console',
    comparatorTab: 'Code Comparator',
    playgroundTab: 'Live Playground',
    matrixTab: 'Comparison Matrix',
    advisorTab: 'Decision Advisor',
    migrationTab: 'Migration Guide',
    regionTab: 'Regions & Quotas',

    // Header & Background Selector
    avatarName: 'Opnibox AI Core',
    quantumFrequency: 'Quantum Frequency',
    telemetryActive: 'HARMONIC TELEMETRY ACTIVE',
    backgroundsBtn: 'Fondos',
    backgroundsTitle: 'Animated Neon Background',
    reducedMotionNote: 'Reduced motion enabled',
    bgOriginalName: 'Original (Motherboard)',
    bgOriginalDesc: 'Red neon LGA-466 PCB with Matrix pulses',
    bgMatrixName: 'Emerald Matrix Rain',
    bgMatrixDesc: 'Classic glowing emerald glyph cascade',
    bgCyanName: 'Cyan Circuits',
    bgCyanDesc: 'Electric cyan PCB traces & data packets',
    bgVioletName: 'Violet Data Waves',
    bgVioletDesc: 'Harmonic 466.16 Hz violet waveforms',

    // Demo / Local mode
    demoBadge: 'Local Demo Mode',
    demoNoticeTitle: 'Local demo mode active (no billing or paid key required)',
    demoNoticeNoKey:
      'No GEMINI_API_KEY is configured in this environment. Responses are simulated locally so you can explore every tool free.',
    demoNoticeQuota:
      'Free-tier API quota or rate limit was reached. Switched automatically to local demo responses with zero billing required.',
    demoNoticeError:
      'The cloud AI endpoint was temporarily unreachable. A structured local demo response was generated instead.',

    // Studio Console
    consoleTitle: 'Opnibox AI Wise Inhuman Algorithm Console',
    modelSelect: 'Inference Model',
    temperature: 'Quantum Temperature',
    reasoningLevel: 'Reasoning Level',
    systemInstruction: 'System Instruction (Wise Inhuman Algorithm)',
    promptLabel: 'Developer Input Prompt',
    generateBtn: 'Execute Inference',
    generating: 'Processing on Neural Fabric...',
    responseTitle: 'Opnibox AI Structured Response',
    copySnippet: 'Copy Snippet',
    copied: 'Copied!',

    // Code Generator & Snippets
    codeTitle: 'Multi-Language Code Generator',
    tsTab: 'TypeScript',
    pyTab: 'Python',
    curlTab: 'cURL',
    jsonTab: 'JSON Protocol',

    // Matrix
    matrixTitle: 'AI Ecosystem Comparison Matrix',
    googleAi: 'Google AI Studio',
    vertexAi: 'Vertex AI Enterprise',
    opniboxAi: 'Opnibox AI (ga_meta@muse.ai)',

    // Free tier & Region
    regionTitle: 'Regions & Quotas Management / Free Tier',
    regionDesc: 'Scale seamlessly from free tier to dedicated high-speed clusters.',
    calculateQuota: 'Calculate Monthly Quota',
    tokensUsed: 'Estimated Tokens per Month',
    estimatedCost: 'Estimated Cost (Free Tier available)',
  },
};
