import React, { useEffect, useRef, useState } from 'react';

export type BackgroundThemeId = 'original' | 'matrix-emerald' | 'circuit-cyan' | 'data-violet';

export const BACKGROUND_STORAGE_KEY = 'opnibox_bg_theme';
const LEGACY_BACKGROUND_STORAGE_KEY = 'sscaner_bg_theme';

export interface BackgroundThemeMeta {
  id: BackgroundThemeId;
  swatch: string;
  glow: string;
  baseBg: string;
}

export const BACKGROUND_THEMES: BackgroundThemeMeta[] = [
  { id: 'original', swatch: '#ff2222', glow: 'rgba(255, 34, 34, 0.55)', baseBg: '#090304' },
  { id: 'matrix-emerald', swatch: '#10b981', glow: 'rgba(16, 185, 129, 0.55)', baseBg: '#020b07' },
  { id: 'circuit-cyan', swatch: '#06b6d4', glow: 'rgba(6, 182, 212, 0.55)', baseBg: '#02090e' },
  { id: 'data-violet', swatch: '#a855f7', glow: 'rgba(168, 85, 247, 0.55)', baseBg: '#090310' },
];

export function isValidBackgroundTheme(value: unknown): value is BackgroundThemeId {
  return (
    value === 'original' ||
    value === 'matrix-emerald' ||
    value === 'circuit-cyan' ||
    value === 'data-violet'
  );
}

export function getSavedBackgroundTheme(): BackgroundThemeId {
  try {
    const saved =
      window.localStorage.getItem(BACKGROUND_STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_BACKGROUND_STORAGE_KEY);
    if (isValidBackgroundTheme(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access failures in restricted iframes
  }
  return 'original';
}

export function saveBackgroundTheme(theme: BackgroundThemeId): void {
  try {
    window.localStorage.setItem(BACKGROUND_STORAGE_KEY, theme);
  } catch {
    // Ignore storage access failures in restricted iframes
  }
}

export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState<boolean>(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches);
    setReduced(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return reduced;
}

interface MotherboardBackgroundProps {
  theme: BackgroundThemeId;
}

const MATRIX_GLYPHS =
  'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789☆♡⁰46616';

export const MotherboardBackground: React.FC<MotherboardBackgroundProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Theme-specific animation state
    const fontSize = 15;
    const cols = Math.max(12, Math.floor(width / fontSize));
    const drops = Array.from({ length: cols }, (_, i) => ((i * 7) % 35) - 10);
    const redDrops = Array.from({ length: Math.max(10, Math.floor(width / 28)) }, (_, i) => (i * 11) % 40);

    // Cyan circuit nodes & packets
    interface Packet {
      x: number;
      y: number;
      dx: number;
      dy: number;
      speed: number;
      life: number;
      trail: Array<{ x: number; y: number }>;
    }
    const gridStep = 56;
    const spawnPacket = (): Packet => {
      const horiz = Math.random() > 0.5;
      const dir = Math.random() > 0.5 ? 1 : -1;
      const gx = Math.floor(Math.random() * Math.max(2, Math.floor(width / gridStep))) * gridStep;
      const gy = Math.floor(Math.random() * Math.max(2, Math.floor(height / gridStep))) * gridStep;
      return {
        x: gx,
        y: gy,
        dx: horiz ? dir : 0,
        dy: horiz ? 0 : dir,
        speed: 1.8 + Math.random() * 2.2,
        life: 90 + Math.floor(Math.random() * 140),
        trail: [{ x: gx, y: gy }],
      };
    };
    const packets: Packet[] = Array.from({ length: 24 }, spawnPacket);

    // Violet data wave particles
    const particles = Array.from({ length: 46 }, (_, i) => ({
      x: ((i * 97) % Math.max(1, width)),
      y: ((i * 53) % Math.max(1, height)),
      r: 1.2 + (i % 3) * 0.9,
      speed: 0.35 + (i % 5) * 0.14,
      phase: i * 0.6,
    }));

    let tick = 0;

    const drawOriginalOverlay = (isStatic: boolean) => {
      ctx.fillStyle = isStatic ? 'rgba(9, 3, 4, 0.35)' : 'rgba(9, 3, 4, 0.14)';
      ctx.fillRect(0, 0, width, height);

      ctx.font = '12px monospace';
      for (let i = 0; i < redDrops.length; i++) {
        const x = i * 28 + 10;
        const y = redDrops[i] * 22;
        const ch = MATRIX_GLYPHS[(i + Math.floor(tick * 0.25)) % MATRIX_GLYPHS.length];
        ctx.fillStyle = i % 4 === 0 ? 'rgba(255, 110, 110, 0.42)' : 'rgba(220, 38, 38, 0.22)';
        ctx.fillText(ch, x, y);

        if (!isStatic) {
          redDrops[i] += 0.42;
          if (y > height && Math.random() > 0.96) {
            redDrops[i] = 0;
          }
        }
      }
    };

    const drawMatrixEmerald = (isStatic: boolean) => {
      if (isStatic) {
        ctx.fillStyle = '#020b07';
        ctx.fillRect(0, 0, width, height);
        ctx.font = `${fontSize}px monospace`;
        for (let i = 0; i < cols; i++) {
          const headRow = Math.floor(((i * 13) % Math.max(10, Math.floor(height / fontSize))));
          for (let t = 0; t < 10; t++) {
            const y = (headRow - t) * fontSize;
            if (y < 0) continue;
            const alpha = Math.max(0.06, 0.72 - t * 0.07);
            ctx.fillStyle = t === 0 ? 'rgba(167, 243, 208, 0.9)' : `rgba(16, 185, 129, ${alpha})`;
            ctx.fillText(MATRIX_GLYPHS[(i * 3 + t) % MATRIX_GLYPHS.length], i * fontSize, y);
          }
        }
        return;
      }

      ctx.fillStyle = 'rgba(2, 11, 7, 0.09)';
      ctx.fillRect(0, 0, width, height);
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < drops.length; i++) {
        const ch = MATRIX_GLYPHS[Math.floor(Math.random() * MATRIX_GLYPHS.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        ctx.fillStyle = '#a7f3d0';
        ctx.fillText(ch, x, y);
        ctx.fillStyle = 'rgba(16, 185, 129, 0.65)';
        ctx.fillText(MATRIX_GLYPHS[(i + tick) % MATRIX_GLYPHS.length], x, y - fontSize);

        if (y > height && Math.random() > 0.972) {
          drops[i] = 0;
        } else {
          drops[i] += 0.65;
        }
      }
    };

    const drawCircuitCyan = (isStatic: boolean) => {
      ctx.fillStyle = isStatic ? '#02090e' : 'rgba(2, 9, 14, 0.16)';
      ctx.fillRect(0, 0, width, height);

      // Draw subtle PCB grid & vias
      ctx.strokeStyle = 'rgba(6, 182, 212, 0.10)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += gridStep) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridStep) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw packets
      for (let i = 0; i < packets.length; i++) {
        const p = packets[i];
        if (!isStatic) {
          p.x += p.dx * p.speed;
          p.y += p.dy * p.speed;
          p.life -= 1;

          // Turn at orthogonal grid intersections
          if (Math.abs(p.x % gridStep) < p.speed && Math.abs(p.y % gridStep) < p.speed && Math.random() > 0.72) {
            p.x = Math.round(p.x / gridStep) * gridStep;
            p.y = Math.round(p.y / gridStep) * gridStep;
            if (p.dx !== 0) {
              p.dx = 0;
              p.dy = Math.random() > 0.5 ? 1 : -1;
            } else {
              p.dy = 0;
              p.dx = Math.random() > 0.5 ? 1 : -1;
            }
          }

          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 22) p.trail.shift();

          if (p.life <= 0 || p.x < -20 || p.x > width + 20 || p.y < -20 || p.y > height + 20) {
            packets[i] = spawnPacket();
            continue;
          }
        }

        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let j = 1; j < p.trail.length; j++) {
            ctx.lineTo(p.trail[j].x, p.trail[j].y);
          }
          ctx.strokeStyle = 'rgba(34, 211, 238, 0.55)';
          ctx.lineWidth = 2;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
        ctx.fillStyle = '#cffafe';
        ctx.fill();
      }

      // Subtle scanline
      const scanY = isStatic ? height * 0.42 : (tick * 1.4) % height;
      const grad = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30);
      grad.addColorStop(0, 'rgba(6, 182, 212, 0)');
      grad.addColorStop(0.5, 'rgba(34, 211, 238, 0.08)');
      grad.addColorStop(1, 'rgba(6, 182, 212, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanY - 30, width, 60);
    };

    const drawDataViolet = (isStatic: boolean) => {
      ctx.fillStyle = '#090310';
      ctx.fillRect(0, 0, width, height);

      // Ambient radial glow
      const radial = ctx.createRadialGradient(
        width * 0.5,
        height * 0.45,
        30,
        width * 0.5,
        height * 0.45,
        Math.max(width, height) * 0.65
      );
      radial.addColorStop(0, 'rgba(147, 51, 234, 0.22)');
      radial.addColorStop(0.5, 'rgba(88, 28, 135, 0.09)');
      radial.addColorStop(1, 'rgba(9, 3, 16, 0)');
      ctx.fillStyle = radial;
      ctx.fillRect(0, 0, width, height);

      const t = isStatic ? 1.2 : tick * 0.018;
      const waveCount = 7;

      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath();
        const baseY = height * (0.2 + w * 0.11);
        const amp = 22 + w * 7;
        const freq = 0.0042 + w * 0.0007;
        for (let x = 0; x <= width; x += 10) {
          const y =
            baseY +
            Math.sin(x * freq + t * (1 + w * 0.14) + w) * amp +
            Math.cos(x * freq * 1.618 - t * 0.8) * (amp * 0.35);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const hue = w % 2 === 0 ? '168, 85, 247' : '232, 121, 249';
        ctx.strokeStyle = `rgba(${hue}, ${0.18 + (w % 3) * 0.11})`;
        ctx.lineWidth = w === 3 ? 2.2 : 1.3;
        ctx.stroke();
      }

      // Floating telemetry particles
      for (const pt of particles) {
        if (!isStatic) {
          pt.x += pt.speed;
          if (pt.x > width + 10) pt.x = -10;
        }
        const py = pt.y + Math.sin(t + pt.phase) * 14;
        ctx.beginPath();
        ctx.arc(pt.x, py, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(216, 180, 254, 0.55)';
        ctx.fill();
      }
    };

    const renderFrame = (isStatic: boolean) => {
      tick += 1;
      if (theme === 'original') drawOriginalOverlay(isStatic);
      else if (theme === 'matrix-emerald') drawMatrixEmerald(isStatic);
      else if (theme === 'circuit-cyan') drawCircuitCyan(isStatic);
      else drawDataViolet(isStatic);
    };

    // Clear initial canvas cleanly when switching themes
    ctx.clearRect(0, 0, width, height);

    if (reducedMotion) {
      // Pre-seed static cyan trails so frozen view looks intentional
      if (theme === 'circuit-cyan') {
        for (let i = 0; i < packets.length; i++) {
          const p = packets[i];
          p.trail = Array.from({ length: 14 }, (_, k) => ({
            x: p.x - p.dx * k * 8,
            y: p.y - p.dy * k * 8,
          })).reverse();
        }
      }
      renderFrame(true);
    } else {
      const loop = () => {
        renderFrame(false);
        animationId = window.requestAnimationFrame(loop);
      };
      animationId = window.requestAnimationFrame(loop);
    }

    return () => {
      window.removeEventListener('resize', resize);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [theme, reducedMotion]);

  const activeMeta = BACKGROUND_THEMES.find((t) => t.id === theme) || BACKGROUND_THEMES[0];

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 transition-colors duration-500"
      style={{ backgroundColor: activeMeta.baseBg }}
      aria-hidden="true"
      data-bg-theme={theme}
    >
      {/* Animated Canvas Layer */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 w-full h-full ${theme === 'original' ? 'opacity-65' : 'opacity-80'}`}
      />

      {/* Original Red Neon Motherboard SVG Schematic */}
      {theme === 'original' && (
        <svg
          className="absolute inset-0 w-full h-full opacity-55"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern id="pcb-grid-red" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="rgba(255, 30, 30, 0.09)" strokeWidth="1" />
              <circle cx="0" cy="0" r="2" fill="rgba(255, 50, 50, 0.25)" />
            </pattern>
            <radialGradient id="red-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ff2e2e" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#800000" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1920" height="1080" fill="url(#pcb-grid-red)" />

          {/* Base Circuit Traces */}
          <g stroke="rgba(255, 40, 40, 0.32)" strokeWidth="1.8" fill="none">
            <path d="M 0 120 H 350 L 430 200 H 900 L 1000 300" />
            <path d="M 220 0 V 250 L 300 330 H 650 L 730 410 V 1080" />
            <path d="M 1220 0 V 400 L 1140 480 H 500 L 420 560 H 0" />
            <path d="M 500 1080 V 700 L 580 620 H 1100 L 1180 540 H 1920" />
            <path d="M 140 1080 V 850 L 220 770 H 440" />
            <path d="M 300 200 L 350 250 H 600 L 650 300" />
            <path d="M 1450 280 L 1380 350 H 1020 L 960 410" />
            <path d="M 800 820 L 860 760 H 1140 L 1200 700" />
          </g>

          {/* Animated neon data pulses over main buses */}
          <g stroke="#ff3b3b" strokeWidth="2" fill="none" opacity="0.65" className="animate-pcb-trace">
            <path d="M 0 120 H 350 L 430 200 H 900 L 1000 300" />
            <path d="M 1220 0 V 400 L 1140 480 H 500 L 420 560 H 0" />
            <path d="M 500 1080 V 700 L 580 620 H 1100 L 1180 540 H 1920" />
          </g>

          {/* Solder Pads & Nodes */}
          <g fill="#ff2929">
            <circle cx="350" cy="120" r="3.5" opacity="0.9" />
            <circle cx="430" cy="200" r="4.5" opacity="0.95" />
            <circle cx="300" cy="330" r="3.5" opacity="0.8" />
            <circle cx="730" cy="410" r="4" opacity="0.85" />
            <circle cx="1140" cy="480" r="3.5" opacity="0.85" />
            <circle cx="420" cy="560" r="4.5" opacity="0.95" />
            <circle cx="580" cy="620" r="3.5" opacity="0.8" />
            <circle cx="1180" cy="540" r="4" opacity="0.9" />
          </g>

          {/* Central LGA-466 Socket */}
          <g transform="translate(960, 540)">
            <rect
              x="-130"
              y="-130"
              width="260"
              height="260"
              rx="14"
              fill="none"
              stroke="rgba(255, 38, 38, 0.45)"
              strokeWidth="2"
              strokeDasharray="10 5"
            />
            <rect
              x="-106"
              y="-106"
              width="212"
              height="212"
              rx="10"
              fill="rgba(35, 5, 6, 0.65)"
              stroke="#ff1e1e"
              strokeWidth="1.5"
            />
            <text
              x="0"
              y="-72"
              fill="#ff6666"
              fontSize="11"
              fontFamily="monospace"
              textAnchor="middle"
              letterSpacing="2"
            >
              SOCKET LGA-466
            </text>
            <text
              x="0"
              y="80"
              fill="#ff6666"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="middle"
              opacity="0.85"
            >
              OPNIBOX AI v3.7
            </text>
            <circle cx="0" cy="0" r="48" fill="url(#red-glow)" className="animate-pulse" />
            <circle cx="0" cy="0" r="7" fill="#fee2e2" />
          </g>

          {/* Silkscreen markers */}
          <text x="48" y="48" fill="rgba(255, 80, 80, 0.45)" fontSize="11" fontFamily="monospace">
            466.16 Hz @ 1.618 (☆)(♡)(⁰)
          </text>
          <text x="1872" y="1042" fill="rgba(255, 80, 80, 0.45)" fontSize="11" fontFamily="monospace" textAnchor="end">
            PCB REV 3.7.0 RED NEON
          </text>
        </svg>
      )}

      {/* Subtle thematic SVG frame accents for Cyan Circuits */}
      {theme === 'circuit-cyan' && (
        <svg
          className="absolute inset-0 w-full h-full opacity-35"
          viewBox="0 0 1920 1080"
          preserveAspectRatio="xMidYMid slice"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g transform="translate(960, 540)">
            <rect
              x="-120"
              y="-120"
              width="240"
              height="240"
              rx="12"
              fill="rgba(2, 24, 34, 0.45)"
              stroke="#22d3ee"
              strokeWidth="1.5"
              strokeDasharray="10 6"
            />
            <text
              x="0"
              y="-80"
              fill="#67e8f9"
              fontSize="10"
              fontFamily="monospace"
              textAnchor="middle"
              letterSpacing="2"
            >
              CYAN BUS // LGA-466
            </text>
            <circle cx="0" cy="0" r="28" fill="none" stroke="rgba(34, 211, 238, 0.6)" strokeWidth="2" />
          </g>
        </svg>
      )}

      {/* Soft readability vignette so UI panels stay crisp on every theme */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/55" />
    </div>
  );
};
