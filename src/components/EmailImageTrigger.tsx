import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Paperclip, X, Images } from 'lucide-react';
import { Language } from '../i18n';

export const EMAIL_ADDRESS = 'ga_meta@muse.ai';

export const PORTRAIT_IMAGE_SRC = '/assets/aistudio/1796616738280_944bb113.jpg';
export const MATRIX_BANNER_SRC =
  '/assets/aistudio/5982f10120c8a02960791535e27a0623aa9c515f3d776b0bea5dc87943b8539f_5982f101.jpg';

interface EmailImageTriggerProps {
  language?: Language;
  variant?: 'badge' | 'inline';
  className?: string;
}

export const EmailImageTrigger: React.FC<EmailImageTriggerProps> = ({
  language = 'es',
  variant = 'inline',
  className = '',
}) => {
  const [open, setOpen] = useState(false);
  const [activeImg, setActiveImg] = useState<'portrait' | 'banner'>('portrait');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const titleHint =
    language === 'es'
      ? open
        ? 'Clic para ocultar imagen y regresar a ga_meta@muse.ai'
        : 'Clic para desplegar imagen adjunta de ga_meta@muse.ai'
      : open
        ? 'Click to hide image and return to ga_meta@muse.ai'
        : 'Click to reveal attached image for ga_meta@muse.ai';

  const triggerClasses =
    variant === 'badge'
      ? 'inline-flex items-center gap-1.5 text-[11px] px-2.5 py-0.5 rounded-md font-mono bg-red-950/90 hover:bg-rose-900/90 text-rose-200 hover:text-white border border-rose-500/70 shadow-[0_0_10px_rgba(255,36,80,0.4)] underline decoration-rose-400/70 underline-offset-2 transition-all cursor-pointer'
      : 'inline-flex items-center gap-1 font-mono text-rose-300 hover:text-amber-200 underline decoration-rose-500/80 underline-offset-2 hover:drop-shadow-[0_0_8px_rgba(255,60,90,0.85)] transition-all cursor-pointer align-baseline';

  return (
    <>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((prev) => !prev);
        }}
        title={titleHint}
        aria-expanded={open}
        aria-label={titleHint}
        className={`${triggerClasses} ${className}`}
      >
        <Paperclip className="w-3 h-3 shrink-0 text-amber-300" />
        <span>{EMAIL_ADDRESS}</span>
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={EMAIL_ADDRESS}
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer animate-fade-in"
          >
            <div className="relative max-w-md w-full flex flex-col items-center gap-3">
              {/* Flaming Red Neon Frame wrapping the revealed image — clicking image closes back to text link */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setOpen(false);
                }}
                title={titleHint}
                className="group relative w-full rounded-2xl p-1.5 bg-gradient-to-br from-rose-500 via-red-600 to-amber-500 shadow-[0_0_35px_rgba(255,32,64,0.8),0_0_65px_rgba(255,88,0,0.45)] transition-transform duration-200 hover:scale-[1.01] cursor-pointer focus:outline-none"
              >
                <div className="relative overflow-hidden rounded-xl bg-black">
                  <img
                    src={activeImg === 'portrait' ? PORTRAIT_IMAGE_SRC : MATRIX_BANNER_SRC}
                    alt="Opnibox AI — ga_meta@muse.ai"
                    className={`w-full ${
                      activeImg === 'portrait' ? 'max-h-[72vh] object-cover' : 'max-h-[60vh] object-contain bg-black'
                    } block select-none`}
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent px-4 py-3 flex items-center justify-between gap-2 text-left">
                    <div className="flex items-center gap-1.5 text-xs font-mono text-rose-200 font-bold">
                      <Paperclip className="w-3.5 h-3.5 text-amber-300" />
                      <span>{EMAIL_ADDRESS}</span>
                    </div>
                    <span className="text-[11px] font-mono text-zinc-200/90 group-hover:text-amber-200">
                      {language === 'es' ? 'Clic para regresar' : 'Click to return'}
                    </span>
                  </div>
                </div>
              </button>

              {/* Compact controls row to switch between the 2 attached images or close */}
              <div
                onClick={(e) => e.stopPropagation()}
                className="flex items-center gap-2 bg-black/85 border border-red-600/60 rounded-full px-3 py-1.5 shadow-lg"
              >
                <button
                  type="button"
                  onClick={() =>
                    setActiveImg((prev) => (prev === 'portrait' ? 'banner' : 'portrait'))
                  }
                  className="inline-flex items-center gap-1.5 text-[11px] font-mono text-rose-200 hover:text-white px-2 py-0.5 rounded-full hover:bg-red-950/70 transition-colors cursor-pointer"
                >
                  <Images className="w-3.5 h-3.5 text-amber-300" />
                  <span>
                    {activeImg === 'portrait'
                      ? language === 'es'
                        ? 'Ver imagen Matrix'
                        : 'View Matrix image'
                      : language === 'es'
                        ? 'Ver retrato neón'
                        : 'View neon portrait'}
                  </span>
                </button>
                <span className="text-zinc-600">|</span>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-zinc-300 hover:text-white px-2 py-0.5 rounded-full hover:bg-red-950/70 transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                  <span>{language === 'es' ? 'Ocultar' : 'Hide'}</span>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};
