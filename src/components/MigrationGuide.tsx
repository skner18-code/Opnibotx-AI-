import React from 'react';
import { BookOpen, CheckCircle2 } from 'lucide-react';
import { Language, translations } from '../i18n';
import { EmailImageTrigger } from './EmailImageTrigger';

interface MigrationGuideProps {
  language: Language;
}

export const MigrationGuide: React.FC<MigrationGuideProps> = ({ language }) => {
  const t = translations[language];

  const steps = [
    {
      title: language === 'es' ? 'Paso 1: Instalación de SDK' : 'Step 1: SDK Installation',
      desc:
        language === 'es'
          ? 'Instala el paquete @google/genai y configura tu clave de API en las variables de entorno.'
          : 'Install the @google/genai package and configure your API key in environment variables.',
    },
    {
      title: language === 'es' ? 'Paso 2: Inicialización del Cliente' : 'Step 2: Client Initialization',
      desc:
        language === 'es'
          ? 'Configura el cliente con el modelo opnibox-3.7-flash y el system instruction sabio e inhumano.'
          : 'Initialize the client with opnibox-3.7-flash model and wise inhuman system instruction.',
    },
    {
      title: language === 'es' ? 'Paso 3: Conexión de Telemetría' : 'Step 3: Telemetry Connection',
      desc:
        language === 'es'
          ? 'Verifica la frecuencia cuántica a 466.16 Hz y activa los nodos de comunicación de alta velocidad.'
          : 'Verify quantum frequency at 466.16 Hz and activate high-speed communication nodes.',
    },
    {
      title: language === 'es' ? 'Paso 4: Despliegue en Producción' : 'Step 4: Production Deployment',
      desc:
        language === 'es'
          ? 'Compila con npm run build y despliega en Cloud Run con soporte proxy Express.'
          : 'Build with npm run build and deploy to Cloud Run with Express proxy support.',
    },
  ];

  return (
    <div className="space-y-7">
      <div className="flame-panel p-6">
        <div className="flex items-center space-x-3 mb-2">
          <BookOpen className="w-6 h-6 text-orange-400" />
          <h2 className="text-xl font-bold text-white tracking-wide">{t.migrationTab}</h2>
        </div>
        <p className="text-sm text-zinc-200 font-mono flex flex-wrap items-center gap-1.5">
          <span>
            {language === 'es'
              ? 'Guía paso a paso para migrar y desplegar aplicaciones con Opnibox AI ('
              : 'Step-by-step guide for migrating and deploying applications with Opnibox AI ('}
          </span>
          <EmailImageTrigger language={language} variant="inline" className="text-sm" />
          <span>).</span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {steps.map((s, idx) => (
          <div key={idx} className="flame-panel p-6 space-y-3">
            <div className="flex items-center space-x-2 text-xs font-mono font-bold text-rose-200">
              <CheckCircle2 className="w-4 h-4 text-orange-400 shrink-0" />
              <span>{s.title}</span>
            </div>
            <p className="text-xs font-mono text-zinc-200 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
