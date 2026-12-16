import React, { useId } from 'react';
import { ChevronRight } from 'lucide-react';
import { useToast } from './ToastContext';

const EMBERS: Array<{
  x: number;
  y: number;
  len: number;
  w: number;
  rot: number;
  op: number;
}> = [
  { x: 64, y: 146, len: 8, w: 1.5, rot: -24, op: 0.72 },
  { x: 106, y: 122, len: 6, w: 1.4, rot: -28, op: 0.65 },
  { x: 128, y: 174, len: 10, w: 1.8, rot: -22, op: 0.85 },
  { x: 158, y: 98, len: 6, w: 1.3, rot: -32, op: 0.58 },
  { x: 176, y: 156, len: 12, w: 2, rot: -26, op: 0.88 },
  { x: 198, y: 192, len: 9, w: 1.7, rot: -18, op: 0.92 },
  { x: 224, y: 142, len: 7, w: 1.4, rot: -30, op: 0.7 },
  { x: 244, y: 88, len: 5, w: 1.2, rot: -24, op: 0.55 },
  { x: 560, y: 162, len: 7, w: 1.4, rot: 22, op: 0.68 },
  { x: 598, y: 184, len: 9, w: 1.6, rot: 24, op: 0.76 },
  { x: 626, y: 138, len: 6, w: 1.3, rot: 28, op: 0.6 },
  { x: 652, y: 172, len: 8, w: 1.6, rot: 20, op: 0.8 },
  { x: 694, y: 108, len: 6, w: 1.3, rot: 25, op: 0.55 },
  { x: 722, y: 146, len: 7, w: 1.5, rot: 18, op: 0.72 },
];

export const FireStreakCard: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const { showToast } = useToast();

  const leftFlameGrad = `left-flame-${uid}`;
  const rightFlameGrad = `right-flame-${uid}`;
  const bottomGlowGrad = `bottom-glow-${uid}`;

  const handleShare = () => {
    const shareText = "You're on fire! 30-day music streak — didn't skip a single beat.";
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    showToast({
      title: 'Streak shared',
      description: '30-day streak highlight copied to your clipboard.',
      variant: 'accent',
    });
  };

  return (
    <div className="liquid-glass-fire-card w-full h-full min-h-[246px] rounded-[28px] overflow-hidden flex items-center justify-center px-6 py-7 select-none">
      {/* Fiery Layered Flames & Rising Embers Artwork */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 260"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 w-full h-full"
      >
        <defs>
          <linearGradient id={leftFlameGrad} x1="0.3" y1="0" x2="0.6" y2="1">
            <stop offset="0%" stopColor="rgba(166, 72, 10, 0.24)" />
            <stop offset="52%" stopColor="rgba(220, 88, 8, 0.34)" />
            <stop offset="100%" stopColor="rgba(255, 114, 12, 0.85)" />
          </linearGradient>
          <linearGradient id={rightFlameGrad} x1="0.4" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FF3614" />
            <stop offset="62%" stopColor="#FF2808" />
            <stop offset="100%" stopColor="#FF5210" />
          </linearGradient>
          <linearGradient id={bottomGlowGrad} x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="rgba(255, 92, 0, 0)" />
            <stop offset="55%" stopColor="rgba(255, 84, 0, 0.28)" />
            <stop offset="100%" stopColor="rgba(255, 132, 16, 0.88)" />
          </linearGradient>
        </defs>

        {/* Left Smoky Amber Flame Silhouette */}
        <path
          d="M -8 260 L -8 54 C 16 14 78 6 126 12 C 188 22 204 72 178 124 C 158 164 128 192 162 214 C 194 232 232 166 254 96 C 282 114 316 154 312 206 C 309 234 298 250 284 260 Z"
          fill={`url(#${leftFlameGrad})`}
        />
        <path
          d="M 28 260 C 32 198 62 166 54 112 C 46 66 24 44 10 38 C 46 28 118 46 130 98 C 142 152 84 188 106 238 C 118 254 148 258 172 260 Z"
          fill="rgba(12, 10, 12, 0.62)"
        />

        {/* Bottom Horizon Blaze Wash */}
        <rect x="0" y="160" width="800" height="100" fill={`url(#${bottomGlowGrad})`} />

        {/* Right Vibrant Flame Silhouette */}
        <path
          d="M 608 260 C 614 218 634 186 664 164 C 656 190 662 206 676 208 C 668 166 686 124 724 98 C 708 134 714 156 734 166 C 742 134 764 108 798 92 L 806 260 Z"
          fill={`url(#${rightFlameGrad})`}
          opacity="0.94"
        />

        {/* Floating Flame Wisp & Spark Dot Above Right Flame */}
        <path
          d="M 744 74 C 746 88 738 100 726 108 C 722 92 730 80 744 74 Z"
          fill="#FF3614"
          opacity="0.92"
        />
        <circle cx="754" cy="126" r="4" fill="#FF3816" opacity="0.92" />

        {/* Rising Diagonal Fire Embers */}
        {EMBERS.map((e, idx) => (
          <rect
            key={idx}
            x={e.x}
            y={e.y}
            width={e.w}
            height={e.len}
            rx={e.w / 2}
            fill="#FF7D1A"
            opacity={e.op}
            transform={`rotate(${e.rot} ${e.x} ${e.y})`}
          />
        ))}
      </svg>

      {/* Centered Content */}
      <div className="relative z-10 flex flex-col items-center text-center max-w-[320px]">
        <h3 className="text-[27px] sm:text-[31px] font-semibold tracking-[-0.02em] leading-[1.15] text-white [text-shadow:0_0_22px_rgba(255,255,255,0.44)]">
          You&rsquo;re on fire!
        </h3>
        <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] font-normal leading-[1.38] text-[#D4D4D8] max-w-[250px]">
          30-day music streak! You didn&rsquo;t skip a single beat.
        </p>

        <button
          type="button"
          onClick={handleShare}
          className="liquid-glass-fire-btn mt-5 inline-flex items-center justify-center gap-1 rounded-[14px] px-5 py-2.5 text-[14.5px] font-medium text-white cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8C38]"
        >
          <span className="relative z-10">Share</span>
          <ChevronRight className="relative z-10 w-4 h-4 stroke-[2.2] text-white/95" />
        </button>
      </div>
    </div>
  );
};
