import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check, CreditCard } from 'lucide-react';
import { useToast } from './ToastContext';

type PaymentPhase = 'idle' | 'animating' | 'done';

const PALETTE: [number, number, number][] = [
  [56, 232, 255],  // electric cyan
  [129, 140, 248], // luminous indigo
  [168, 85, 247],  // vivid violet
  [244, 114, 182], // radiant magenta-pink
  [250, 204, 21],  // warm gold-amber
  [52, 211, 153],  // fresh aqua-mint
  [236, 72, 153],  // hot pink
];

function sampleSpectrum(v: number): [number, number, number] {
  const wrapped = ((v % 1) + 1) % 1;
  const scaled = wrapped * PALETTE.length;
  const i0 = Math.floor(scaled) % PALETTE.length;
  const i1 = (i0 + 1) % PALETTE.length;
  const f = scaled - Math.floor(scaled);
  const c0 = PALETTE[i0];
  const c1 = PALETTE[i1];
  return [
    Math.round(c0[0] + (c1[0] - c0[0]) * f),
    Math.round(c0[1] + (c1[1] - c0[1]) * f),
    Math.round(c0[2] + (c1[2] - c0[2]) * f),
  ];
}

function cellHash(col: number, row: number): number {
  const s = Math.sin(col * 127.1 + row * 311.7) * 43758.5453123;
  return s - Math.floor(s);
}

function easeInOutSine(t: number): number {
  return -(Math.cos(Math.PI * t) - 1) / 2;
}

function roundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function distToRoundedRectEdge(
  px: number,
  py: number,
  w: number,
  h: number,
  r: number
): number {
  const cx = Math.max(r, Math.min(w - r, px));
  const cy = Math.max(r, Math.min(h - r, py));
  const inCorner = (px < r || px > w - r) && (py < r || py > h - r);
  if (inCorner) {
    const d = Math.hypot(px - cx, py - cy);
    return Math.abs(r - d);
  }
  return Math.min(px, w - px, py, h - py);
}

export const PaymentPixelCard: React.FC = () => {
  const { showToast } = useToast();
  const [phase, setPhase] = useState<PaymentPhase>('idle');
  const [arrivedFlipped, setArrivedFlipped] = useState(false);
  const [headerFlipped, setHeaderFlipped] = useState(false);
  const [iconFlipped, setIconFlipped] = useState(false);
  const [buttonFlipped, setButtonFlipped] = useState(false);

  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => stopAnimation();
  }, [stopAnimation]);

  const startPixelWave = useCallback(() => {
    if (phase === 'animating') return;

    if (phase === 'done') {
      setPhase('idle');
      setArrivedFlipped(false);
      setHeaderFlipped(false);
      setIconFlipped(false);
      setButtonFlipped(false);
      const canvas = canvasRef.current;
      if (canvas) {
        const ctx = canvas.getContext('2d');
        ctx?.clearRect(0, 0, canvas.width, canvas.height);
      }
      return;
    }

    stopAnimation();
    setPhase('animating');
    setArrivedFlipped(false);
    setHeaderFlipped(false);
    setIconFlipped(false);
    setButtonFlipped(false);

    const card = cardRef.current;
    const canvas = canvasRef.current;
    if (!card || !canvas) return;

    const rect = card.getBoundingClientRect();
    const W = Math.max(300, Math.round(rect.width));
    const H = Math.max(400, Math.round(rect.height));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const step = 7.5;
    const cols = Math.ceil(W / step);
    const rows = Math.ceil(H / step);
    const borderRadius = 30;
    const duration = 2700;
    const startTime = performance.now();

    let flippedArrived = false;
    let flippedHeader = false;
    let flippedIcon = false;
    let flippedButton = false;

    const badgeX = W / 2;
    const badgeY = 58;
    const badgeR = 27;

    const drawFrame = (now: number) => {
      const rawT = Math.min(1, (now - startTime) / duration);
      const p = easeInOutSine(rawT);

      // Synchronize content flips right as the wave crest sweeps past each row
      if (!flippedArrived && p >= 0.42) {
        flippedArrived = true;
        setArrivedFlipped(true);
      }
      if (!flippedHeader && p >= 0.66) {
        flippedHeader = true;
        setHeaderFlipped(true);
      }
      if (!flippedIcon && p >= 0.76) {
        flippedIcon = true;
        setIconFlipped(true);
      }
      if (!flippedButton && p >= 0.85) {
        flippedButton = true;
        setButtonFlipped(true);
      }

      ctx.save();
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      roundedRectPath(ctx, 0, 0, W, H, borderRadius);
      ctx.clip();

      // Wave centerline sweeps from below bottom edge to above top edge
      const waveBaseY = H + 78 - p * (H + 245);
      const bandHeight = 158;
      // Smooth global fade-out only at the very end so perimeter trail vanishes cleanly
      const globalFade = rawT > 0.84 ? Math.max(0, 1 - (rawT - 0.84) / 0.16) : 1;
      const perimeterFade =
        rawT < 0.12
          ? rawT / 0.12
          : rawT > 0.78
            ? Math.max(0, 1 - (rawT - 0.78) / 0.22)
            : 1;

      for (let row = 0; row < rows; row++) {
        const cy = row * step + step * 0.5;
        for (let col = 0; col < cols; col++) {
          const cx = col * step + step * 0.5;
          const normX = cx / W;

          // Organic arched wave front (higher in middle with subtle pixel ripples)
          const arch = Math.sin(normX * Math.PI) * 34;
          const ripple =
            Math.sin(col * 0.36 + rawT * 10) * 9 +
            Math.cos(col * 0.74 - rawT * 7) * 5;
          const localFrontY = waveBaseY - arch - ripple;

          const d = cy - localFrontY; // > 0 behind wave front, < 0 ahead of wave front
          const hVal = cellHash(col, row);

          // 1. Dark checkerboard dither band just ahead of the colored wave
          if (d > -34 && d <= 18) {
            const isChecker = (col + row) % 2 === 0;
            if (isChecker) {
              const aheadRatio = Math.max(0, 1 - Math.abs(d + 8) / 28);
              const alpha = aheadRatio * 0.72 * globalFade;
              if (alpha > 0.04) {
                ctx.fillStyle = `rgba(9, 9, 13, ${alpha.toFixed(3)})`;
                ctx.fillRect(cx - step * 0.5, cy - step * 0.5, step, step);
              }
            } else if (d > -14 && d <= 4 && hVal > 0.72) {
              // Tiny leading sparkle pixels right inside the checkerboard frontier
              const hueField =
                col * 0.022 +
                row * 0.015 +
                Math.sin(col * 0.12 + rawT * 4) * 0.18 +
                rawT * 0.55;
              const [r, g, b] = sampleSpectrum(hueField);
              ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(0.75 * globalFade).toFixed(3)})`;
              ctx.fillRect(cx - 1.1, cy - 1.1, 2.2, 2.2);
            }
          }

          // 2. Main colorful halftone dot-matrix wave
          let renderedMainDot = false;
          if (d >= -4 && d <= bandHeight) {
            const u = Math.max(0, d) / bandHeight;
            const env =
              u < 0.34
                ? Math.pow(u / 0.34, 0.85)
                : Math.pow(1 - (u - 0.34) / 0.66, 1.15);

            // Subtle dark contrast backing inside core wave so colored halftone pops over text/cards
            if (u < 0.62 && env > 0.18) {
              const veilAlpha = Math.min(0.68, env * 0.68) * globalFade;
              ctx.fillStyle = `rgba(8, 8, 12, ${veilAlpha.toFixed(3)})`;
              ctx.fillRect(cx - step * 0.5, cy - step * 0.5, step, step);
            }

            const jitter = 0.68 + hVal * 0.44;
            const dotRadius = step * 0.44 * env * jitter;

            if (dotRadius > 0.55) {
              // Organic 2D color cloud (gold/amber, cyan, indigo, violet, magenta)
              const cloud =
                Math.sin(col * 0.11 + rawT * 3.8) * 0.24 +
                Math.cos(row * 0.09 - rawT * 2.9) * 0.22 +
                Math.sin((col - row) * 0.075 + rawT * 2.2) * 0.18 +
                normX * 0.58 +
                (1 - cy / H) * 0.24;

              let [r, g, b] = sampleSpectrum(cloud);
              let dotAlpha = Math.min(0.98, (0.35 + env * 0.72) * globalFade);
              let finalRadius = dotRadius;

              // Highlight top badge silhouette with luminous pink/magenta pixel morph (Image 3)
              const distBadge = Math.hypot(cx - badgeX, cy - badgeY);
              if (distBadge <= badgeR + 2 && rawT > 0.42 && rawT < 0.86) {
                const badgeBoost = 1 - Math.abs(rawT - 0.64) / 0.22;
                if (badgeBoost > 0) {
                  r = Math.round(r * (1 - badgeBoost) + 248 * badgeBoost);
                  g = Math.round(g * (1 - badgeBoost) + 148 * badgeBoost);
                  b = Math.round(b * (1 - badgeBoost) + 245 * badgeBoost);
                  finalRadius = Math.max(finalRadius, step * 0.44 * Math.min(1, badgeBoost * 1.15));
                  dotAlpha = Math.min(1, Math.max(dotAlpha, badgeBoost * 0.98));
                }
              }

              // Crisp cyan/pink pixel sparkle across subtitle & amount bands as wave sweeps through
              const overSubtitle = Math.abs(cy - 108) < 11 && Math.abs(cx - W / 2) < 78;
              const overAmount = Math.abs(cy - 144) < 18 && Math.abs(cx - W / 2) < 88;
              if ((overSubtitle || overAmount) && env > 0.35 && hVal > 0.35) {
                const isCyan = hVal > 0.52;
                r = isCyan ? 112 : 244;
                g = isCyan ? 240 : 126;
                b = isCyan ? 255 : 210;
                finalRadius = Math.min(step * 0.44, finalRadius * 1.18);
                dotAlpha = Math.min(1, dotAlpha * 1.15);
              }

              ctx.beginPath();
              ctx.arc(cx, cy, finalRadius, 0, Math.PI * 2);
              ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${dotAlpha.toFixed(3)})`;
              ctx.fill();
              renderedMainDot = true;
            }
          }

          // 3. Luminous colorful perimeter pixel trail wrapping card edges (Image 3)
          if (!renderedMainDot && d > 0 && perimeterFade > 0.02) {
            const edgeDist = distToRoundedRectEdge(cx, cy, W, H, borderRadius);
            if (edgeDist <= step * 1.25) {
              const edgeFactor = Math.max(0, 1 - edgeDist / (step * 1.3));
              const twinkle = 0.62 + 0.38 * Math.sin(rawT * 18 + col * 0.9 + row * 0.7);
              const hue =
                (col * 0.035 + row * 0.028 + rawT * 0.85 + Math.sin(row * 0.14) * 0.15);
              const [r, g, b] = sampleSpectrum(hue);
              const pRadius = step * 0.32 * edgeFactor * (0.7 + hVal * 0.35);
              const pAlpha = edgeFactor * twinkle * perimeterFade * 0.92;

              if (pRadius > 0.45 && pAlpha > 0.05) {
                ctx.beginPath();
                ctx.arc(cx, cy, pRadius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${pAlpha.toFixed(3)})`;
                ctx.fill();
              }
            }
          }
        }
      }

      ctx.restore();

      if (rawT < 1) {
        rafRef.current = requestAnimationFrame(drawFrame);
      } else {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, W, H);
        rafRef.current = null;
        setPhase('done');
        setArrivedFlipped(true);
        setHeaderFlipped(true);
        setIconFlipped(true);
        setButtonFlipped(true);
        showToast({
          title: 'Payment confirmed',
          description: '$840.00 sent to Jordan Reyes · Design sprint.',
          variant: 'success',
        });
      }
    };

    rafRef.current = requestAnimationFrame(drawFrame);
  }, [phase, showToast, stopAnimation]);

  const showDoneUI = phase === 'done' || buttonFlipped;
  const showGreenIcon = phase === 'done' || iconFlipped;
  const showPaidHeader = phase === 'done' || headerFlipped;
  const showArrivedRow = phase === 'done' || arrivedFlipped;

  return (
    <div
      ref={cardRef}
      className="liquid-glass relative w-full h-full rounded-[30px] p-6 pt-8 overflow-hidden select-none flex flex-col justify-between"
    >
      {/* Top Content & Receipt Details (behind pixel wave so wave pixelates them cleanly) */}
      <div className="relative z-10 flex flex-col items-center">
        {/* Top Status Circle Badge */}
        <div
          className={`w-[54px] h-[54px] rounded-full flex items-center justify-center transition-all duration-300 ${
            showGreenIcon
              ? 'bg-[#22C55E] shadow-[0_0_28px_rgba(34,197,94,0.42),inset_0_1.5px_1px_rgba(255,255,255,0.42)] scale-100'
              : 'liquid-glass-circle-btn text-white/85 scale-95'
          }`}
        >
          {showGreenIcon ? (
            <Check className="w-[27px] h-[27px] text-white stroke-[2.8]" />
          ) : (
            <CreditCard className="w-[22px] h-[22px] text-white/90 stroke-[1.8]" />
          )}
        </div>

        {/* Recipient Subtitle */}
        <p className="mt-4 text-[14px] tracking-[-0.01em] text-[#8E8E98]">
          {showPaidHeader ? 'Paid to ' : 'Pay to '}
          <span className="font-semibold text-[#F5F5F7]">Jordan Reyes</span>
        </p>

        {/* Hero Amount */}
        <p className="mt-1 text-[38px] font-bold tracking-[-0.03em] leading-[1.12] text-[#F7F7FA] tabular-nums">
          $840.00
        </p>

        {/* Receipt Details Box */}
        <div className="mt-6 w-full rounded-[20px] bg-white/[0.03] border border-white/[0.08] px-4 py-1 divide-y divide-white/[0.06] shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.06)]">
          <div className="flex items-center justify-between py-3 text-[13px]">
            <span className="text-[#7E7E88]">From</span>
            <span className="font-semibold text-[#F2F2F6] tabular-nums">
              Main card &middot;&middot; 7310
            </span>
          </div>

          <div className="flex items-center justify-between py-3 text-[13px]">
            <span className="text-[#7E7E88]">
              {showArrivedRow ? 'Arrived' : 'Arrives'}
            </span>
            <span className="font-semibold text-[#F2F2F6] tabular-nums">
              {showArrivedRow ? '9:41 AM' : 'Instantly'}
            </span>
          </div>

          <div className="flex items-center justify-between py-3 text-[13px]">
            <span className="text-[#7E7E88]">Fee</span>
            <span className="font-semibold text-[#F2F2F6]">Free</span>
          </div>

          <div className="flex items-center justify-between py-3 text-[13px]">
            <span className="text-[#7E7E88]">Note</span>
            <span className="font-semibold text-[#F2F2F6]">Design sprint</span>
          </div>
        </div>
      </div>

      {/* Bottom-to-Top Colorful Halftone Pixel Wave Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-20"
      />

      {/* Primary Action Pill Button (above canvas so pixel wave flows crisply around it) */}
      <div className="relative z-30 mt-6">
        <button
          type="button"
          onClick={startPixelWave}
          disabled={phase === 'animating'}
          className="w-full h-[50px] rounded-full bg-[#F5F5F7] hover:bg-white active:scale-[0.985] disabled:cursor-wait text-[#0B0B0D] text-[15px] font-semibold tracking-[-0.01em] shadow-[0_8px_24px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,255,255,0.9)] transition-all duration-150 flex items-center justify-center gap-2 cursor-pointer"
        >
          {showDoneUI ? 'Done' : 'Confirm'}
        </button>
      </div>
    </div>
  );
};
