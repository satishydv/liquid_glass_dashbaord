import React from 'react';
import { ASSETS, DailyTargets, RunningStats } from '../data/fitnessData';

interface MiddleWidgetsProps {
  targets: DailyTargets;
  running: RunningStats;
  onOpenTargetsModal: () => void;
  onOpenRunModal: () => void;
  onQuickWater: () => void;
  searchQuery?: string;
}

export const MiddleWidgets: React.FC<MiddleWidgetsProps> = ({
  targets,
  running,
  onOpenTargetsModal,
  onOpenRunModal,
  onQuickWater,
  searchQuery = '',
}) => {
  const q = searchQuery.trim().toLowerCase();
  const isTargetHighlighted = (label: string) => q.length > 0 && label.toLowerCase().includes(q);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_1fr] gap-4">
      {/* LEFT: MY DAILY TARGET */}
      <div className="liquid-glass rounded-[22px] p-4 bg-white dark:bg-transparent flex flex-col justify-between">
        <div className="flex items-center justify-between mb-3 px-0.5">
          <h2 className="text-[15px] font-medium text-neutral-900 dark:text-[#F0F0F0]">
            My Daily Target
          </h2>
          <button
            type="button"
            onClick={onOpenTargetsModal}
            className="text-[11.5px] font-medium text-neutral-500 dark:text-[#C8C8C8] hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            See All
          </button>
        </div>

        <div className="grid grid-cols-2 gap-3 flex-1">
          {/* Water */}
          <button
            type="button"
            onClick={onQuickWater}
            title="Click to log +200ml water"
            className={`liquid-glass-inner text-left rounded-[14px] p-3.5 transition-all duration-150 bg-neutral-50 dark:bg-transparent flex flex-col justify-between min-h-[112px] cursor-pointer ${
              isTargetHighlighted('water hydration') ? 'ring-2 ring-[#4BA3F7]' : ''
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="text-[14.5px] font-medium text-neutral-900 dark:text-white">
                Water
              </span>
              {/* Glossy Blue Water Drop SVG */}
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                <defs>
                  <linearGradient id="drop-grad" x1="30%" y1="10%" x2="80%" y2="95%">
                    <stop offset="0%" stopColor="#8FD3FF" />
                    <stop offset="55%" stopColor="#3B9DF5" />
                    <stop offset="100%" stopColor="#1B6FD6" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 2.5C12 2.5 5.5 10.2 5.5 14.8C5.5 18.5 8.4 21.5 12 21.5C15.6 21.5 18.5 18.5 18.5 14.8C18.5 10.2 12 2.5 12 2.5Z"
                  fill="url(#drop-grad)"
                />
                <ellipse cx="9.8" cy="14.2" rx="1.4" ry="2.6" transform="rotate(-18 9.8 14.2)" fill="#D8F1FF" fillOpacity="0.65" />
              </svg>
            </div>
            <div className="mt-4">
              <p className="text-[10.5px] text-neutral-500 dark:text-[#A3A3A3]">Total Cons</p>
              <p className="text-[16px] font-semibold text-neutral-900 dark:text-white tabular-nums mt-0.5">
                {targets.waterMl}ml
              </p>
            </div>
          </button>

          {/* Calories */}
          <button
            type="button"
            onClick={onOpenTargetsModal}
            className={`liquid-glass-inner text-left rounded-[14px] p-3.5 transition-all duration-150 bg-neutral-50 dark:bg-transparent flex flex-col justify-between min-h-[112px] cursor-pointer ${
              isTargetHighlighted('calories kcal') ? 'ring-2 ring-[#E88B53]' : ''
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="text-[14.5px] font-medium text-neutral-900 dark:text-white">
                Calories
              </span>
              {/* Orange-Yellow Flame SVG */}
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                <defs>
                  <linearGradient id="flame-grad" x1="50%" y1="0%" x2="50%" y2="100%">
                    <stop offset="0%" stopColor="#FFE17D" />
                    <stop offset="45%" stopColor="#F97316" />
                    <stop offset="100%" stopColor="#DC2626" />
                  </linearGradient>
                </defs>
                <path
                  d="M12.5 2.5C12.5 2.5 17 6.5 17 12.2C17 16.5 14.7 20.5 11.5 21.2C8 21.9 5.5 18.8 5.5 14.7C5.5 11.5 7.4 8.7 9 7.2C8.8 9.2 9.8 10.2 10.6 10.2C10.2 7.5 11.4 4.5 12.5 2.5Z"
                  fill="url(#flame-grad)"
                />
                <path
                  d="M11.6 12.5C12.9 14 13.7 15.6 13.4 17.5C13.1 19 11.9 19.9 10.7 19.6C9.5 19.3 8.9 18 9.3 16.4C9.7 14.9 10.8 13.8 11.6 12.5Z"
                  fill="#FEF08A"
                />
              </svg>
            </div>
            <div className="mt-4">
              <p className="text-[10.5px] text-neutral-500 dark:text-[#A3A3A3]">Total Cons</p>
              <p className="text-[16px] font-semibold text-neutral-900 dark:text-white tabular-nums mt-0.5">
                {targets.caloriesKcal}kCal
              </p>
            </div>
          </button>

          {/* Weight */}
          <button
            type="button"
            onClick={onOpenTargetsModal}
            className={`liquid-glass-inner text-left rounded-[14px] p-3.5 transition-all duration-150 bg-neutral-50 dark:bg-transparent flex flex-col justify-between min-h-[112px] cursor-pointer ${
              isTargetHighlighted('weight kg') ? 'ring-2 ring-[#D9842A]' : ''
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="text-[14.5px] font-medium text-neutral-900 dark:text-white">
                Weight
              </span>
              {/* Amber Weight Scale / Kettlebell Icon */}
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                <rect x="4" y="5" width="16" height="15" rx="3.5" fill="#B45309" />
                <rect x="5.5" y="6.5" width="13" height="12" rx="2.5" fill="#D97706" />
                <path d="M8.5 11.5a3.5 3.5 0 0 1 7 0" fill="#FEF3C7" />
                <line x1="12" y1="11.5" x2="13.8" y2="8.8" stroke="#78350F" strokeWidth="1.4" strokeLinecap="round" />
                <rect x="8.5" y="14.5" width="7" height="2" rx="1" fill="#92400E" />
              </svg>
            </div>
            <div className="mt-4">
              <p className="text-[10.5px] text-neutral-500 dark:text-[#A3A3A3]">My Weight</p>
              <p className="text-[16px] font-semibold text-neutral-900 dark:text-white tabular-nums mt-0.5">
                {targets.weightKg}Kg
              </p>
            </div>
          </button>

          {/* Bpm */}
          <button
            type="button"
            onClick={onOpenTargetsModal}
            className={`liquid-glass-inner text-left rounded-[14px] p-3.5 transition-all duration-150 bg-neutral-50 dark:bg-transparent flex flex-col justify-between min-h-[112px] cursor-pointer ${
              isTargetHighlighted('bpm heart') ? 'ring-2 ring-[#EF4444]' : ''
            }`}
          >
            <div className="flex items-start justify-between">
              <span className="text-[14.5px] font-medium text-neutral-900 dark:text-white">
                Bpm
              </span>
              {/* Red Heart with Pulse Icon */}
              <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                <defs>
                  <linearGradient id="bpm-heart" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FB7185" />
                    <stop offset="55%" stopColor="#EA580C" />
                    <stop offset="100%" stopColor="#DC2626" />
                  </linearGradient>
                </defs>
                <path
                  d="M12 20.5s-7.5-4.6-9.2-8.8C1.7 8.8 3.6 5.5 6.9 5.5c1.9 0 3.6 1 5.1 2.7 1.5-1.7 3.2-2.7 5.1-2.7 3.3 0 5.2 3.3 4.1 6.2-1.7 4.2-9.2 8.8-9.2 8.8z"
                  fill="url(#bpm-heart)"
                />
                <path
                  d="M5.5 12.2h3.1l1.4-2.8 2 5.2 1.6-2.4h4.9"
                  fill="none"
                  stroke="#FFF7ED"
                  strokeWidth="1.45"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="mt-4">
              <p className="text-[10.5px] text-neutral-500 dark:text-[#A3A3A3]">My Bpm</p>
              <p className="text-[16px] font-semibold text-neutral-900 dark:text-white tabular-nums mt-0.5">
                {targets.bpm} Bpm
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* RIGHT: RUNNING WITH RESISTANCE BAND */}
      <div
        onClick={onOpenRunModal}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpenRunModal();
          }
        }}
        className={`liquid-glass liquid-glass-elevated overflow-hidden rounded-[22px] bg-[#212121] transition-all duration-200 min-h-[246px] sm:min-h-[268px] flex items-end p-4 sm:p-5 cursor-pointer group ${
          isTargetHighlighted('running resistance band km distance') ? 'ring-2 ring-[#38BDF8]' : ''
        }`}
      >
        {/* Subtle studio radial backdrop matching the card */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 75% 50%, rgba(56, 189, 248, 0.06) 0%, rgba(33, 33, 33, 0) 60%)',
          }}
        />

        {/* Runner Image — positioned on the right and blended seamlessly into dark glass */}
        <div className="pointer-events-none absolute right-0 sm:right-1 bottom-1 top-3 w-[56%] sm:w-[58%] flex items-center justify-end overflow-hidden">
          <img
            src={ASSETS.runner}
            alt="Athlete running with resistance band"
            referrerPolicy="no-referrer"
            className="h-full w-full object-contain object-right-bottom select-none transition-transform duration-300 group-hover:scale-[1.03]"
            style={{
              maskImage:
                'radial-gradient(ellipse 84% 90% at 54% 52%, black 66%, transparent 98%)',
              WebkitMaskImage:
                'radial-gradient(ellipse 84% 90% at 54% 52%, black 66%, transparent 98%)',
            }}
          />
        </div>

        {/* Left text & distance metrics */}
        <div className="relative z-10 flex flex-col justify-end max-w-[52%] space-y-4">
          <h3 className="text-[16.5px] font-semibold leading-[1.3] text-white">
            Running with
            <br />
            resistance
            <br />
            band
          </h3>

          <div className="space-y-3">
            <div className="pl-2.5 border-l border-white/35">
              <div className="flex items-baseline gap-1">
                <span className="text-[20px] font-semibold leading-none text-white tabular-nums">
                  {running.todayKm}
                </span>
                <span className="text-[12px] text-[#D4D4D4]">km</span>
              </div>
              <p className="text-[10.5px] text-[#A3A3A3] mt-1 leading-tight">
                Today&apos;s distance
              </p>
            </div>

            <div className="pl-2.5 border-l border-white/35">
              <div className="flex items-baseline gap-1">
                <span className="text-[20px] font-semibold leading-none text-white tabular-nums">
                  {running.totalCoveredKm}
                </span>
                <span className="text-[12px] text-[#D4D4D4]">km</span>
              </div>
              <p className="text-[10.5px] text-[#A3A3A3] mt-1 leading-tight">
                Today&apos;s distance covered
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
