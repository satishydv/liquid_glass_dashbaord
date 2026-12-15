import React, { useState } from 'react';
import { Zap, Heart, Moon, Plus } from 'lucide-react';
import { CALORIE_BARS, SLEEP_BARS } from '../data/fitnessData';

interface MetricCardsProps {
  calories: number;
  heartRate: number;
  steps: number;
  stepsGoal: number;
  sleepHours: number;
  onAddSteps: (delta: number) => void;
  onAddCalories: (delta: number) => void;
  searchQuery?: string;
}

export const MetricCards: React.FC<MetricCardsProps> = ({
  calories,
  heartRate,
  steps,
  stepsGoal,
  sleepHours,
  onAddSteps,
  onAddCalories,
  searchQuery = '',
}) => {
  const [hoveredCalBar, setHoveredCalBar] = useState<number | null>(null);
  const [hoveredSleepBar, setHoveredSleepBar] = useState<number | null>(null);
  const [hoveredHrIndex, setHoveredHrIndex] = useState<number | null>(null);

  const q = searchQuery.trim().toLowerCase();
  const isHighlighted = (label: string) => q.length > 0 && label.toLowerCase().includes(q);

  // Donut progress calculation matching the screenshot's vibrant green arc (~62%) + white remainder arc (~38%)
  const radius = 43;
  const circumference = 2 * Math.PI * radius;
  const clampedRatio = Math.min(Math.max(steps / stepsGoal, 0.12), 0.96);
  const greenLength = circumference * clampedRatio;

  // Interactive ECG points along the exact QRS heartbeat curve
  const ecgReadouts = [
    { x: 24, y: 42, bpm: 92, label: 'Rest' },
    { x: 56, y: 12, bpm: 118, label: 'Peak 1' },
    { x: 64, y: 68, bpm: 96, label: 'Dip' },
    { x: 112, y: 42, bpm: 101, label: 'Steady' },
    { x: 146, y: 12, bpm: 121, label: 'Peak 2' },
    { x: 154, y: 68, bpm: 99, label: 'Recovery' },
  ];

  return (
    <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 sm:gap-3.5">
      {/* 1. CALORIES CARD */}
      <div
        className={`liquid-glass flex flex-col justify-between rounded-[20px] p-3.5 sm:p-4 h-[154px] sm:h-[166px] transition-all duration-200 bg-transparent ${
          isHighlighted('calories kcal') ? 'ring-2 ring-[#E88B53]' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-[12.5px] sm:text-[13px] font-medium text-[#E8E8E8]">
            Calories
          </span>
          <button
            type="button"
            onClick={() => onAddCalories(50)}
            title="Log +50 kcal burned"
            className="liquid-glass-orb-orange w-7 h-7 rounded-full flex items-center justify-center text-white transition-transform hover:brightness-110 active:scale-95 cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 fill-white stroke-white" />
          </button>
        </div>

        {/* Symmetric Equalizer Bar Chart */}
        <div className="relative flex-1 flex items-center justify-center my-0.5">
          {hoveredCalBar !== null && (
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-10 px-2 py-0.5 rounded-md bg-[#2A2A2A] border border-white/15 text-[10px] font-medium text-white whitespace-nowrap shadow-md tabular-nums pointer-events-none">
              {CALORIE_BARS[hoveredCalBar].label} · {CALORIE_BARS[hoveredCalBar].kcal} kcal
            </div>
          )}
          <div className="flex items-center justify-center gap-[4px] sm:gap-[7px] h-[56px] sm:h-[64px] w-full px-0.5 sm:px-2">
            {CALORIE_BARS.map((bar, idx) => (
              <button
                key={bar.label}
                type="button"
                aria-label={`${bar.label}: ${bar.kcal} kcal`}
                onMouseEnter={() => setHoveredCalBar(idx)}
                onMouseLeave={() => setHoveredCalBar(null)}
                onFocus={() => setHoveredCalBar(idx)}
                onBlur={() => setHoveredCalBar(null)}
                onClick={() => onAddCalories(25)}
                className="group relative flex items-center justify-center h-full px-[2px] cursor-pointer focus:outline-none"
              >
                <span
                  style={{ height: `${bar.height}%` }}
                  className={`block w-[2.8px] rounded-full transition-transform duration-150 group-hover:scale-y-110 ${
                    bar.accent
                      ? 'bg-[#E88B53]'
                      : 'bg-neutral-400 dark:bg-[#D6D6D6]'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-baseline gap-1.5">
          <span className="text-[22px] font-semibold leading-none tracking-tight text-[#E88B53] tabular-nums">
            {calories}
          </span>
          <span className="text-[11.5px] font-normal text-neutral-500 dark:text-[#CFCFCF]">
            kcal
          </span>
        </div>
      </div>

      {/* 2. HEART RATE CARD */}
      <div
        className={`liquid-glass flex flex-col justify-between rounded-[20px] p-3.5 sm:p-4 h-[154px] sm:h-[166px] transition-all duration-200 bg-transparent ${
          isHighlighted('heart rate bpm') ? 'ring-2 ring-[#C65384]' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-[12.5px] sm:text-[13px] font-medium text-[#E8E8E8]">
            Heart Rate
          </span>
          <div className="liquid-glass-orb-pink w-7 h-7 rounded-full flex items-center justify-center text-white">
            <Heart className="w-3.5 h-3.5 stroke-[2.2]" />
          </div>
        </div>

        {/* Crisp ECG Pulse SVG */}
        <div className="relative flex-1 flex items-center justify-center my-0.5">
          {hoveredHrIndex !== null && (
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-10 px-2 py-0.5 rounded-md bg-neutral-900 dark:bg-[#2A2A2A] border border-white/15 text-[10px] font-medium text-white whitespace-nowrap shadow-md tabular-nums pointer-events-none">
              {ecgReadouts[hoveredHrIndex].label} · {ecgReadouts[hoveredHrIndex].bpm} bpm
            </div>
          )}
          <svg
            viewBox="0 0 200 80"
            className="w-full h-[64px] overflow-visible"
            aria-label="Heart rate ECG waveform"
          >
            <defs>
              <filter id="ecg-glow" x="-10%" y="-20%" width="120%" height="140%">
                <feDropShadow dx="0" dy="0" stdDeviation="1.8" floodColor="#C65384" floodOpacity="0.45" />
              </filter>
            </defs>
            <path
              d="M 8 42 L 42 42 L 48 34 L 52 46 L 56 12 L 64 68 L 70 36 L 75 42 L 132 42 L 138 34 L 142 46 L 146 12 L 154 68 L 160 36 L 166 42 L 192 42"
              fill="none"
              stroke="#C55484"
              strokeWidth="1.65"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#ecg-glow)"
            />
            {ecgReadouts.map((pt, i) => (
              <g key={pt.label}>
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={hoveredHrIndex === i ? 4.2 : 0}
                  fill="#E473A4"
                  className="transition-all duration-150"
                />
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r={10}
                  fill="transparent"
                  className="cursor-pointer"
                  onMouseEnter={() => setHoveredHrIndex(i)}
                  onMouseLeave={() => setHoveredHrIndex(null)}
                />
              </g>
            ))}
          </svg>
        </div>

        <div className="flex items-baseline gap-1.5">
          <span className="text-[22px] font-semibold leading-none tracking-tight text-[#C55484] tabular-nums">
            {heartRate}
          </span>
          <span className="text-[11.5px] font-normal text-neutral-500 dark:text-[#CFCFCF]">
            bpm/day
          </span>
        </div>
      </div>

      {/* 3. STEPS CARD */}
      <div
        className={`liquid-glass flex flex-col justify-between rounded-[20px] p-3.5 sm:p-4 h-[154px] sm:h-[166px] transition-all duration-200 bg-transparent ${
          isHighlighted('steps walk') ? 'ring-2 ring-[#7CC93E]' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-[12.5px] sm:text-[13px] font-medium text-[#E8E8E8]">
            Steps
          </span>
          <button
            type="button"
            onClick={() => onAddSteps(250)}
            title="Log +250 steps"
            className="liquid-glass-orb-green w-7 h-7 rounded-full flex items-center justify-center text-white transition-transform hover:brightness-110 active:scale-95 cursor-pointer group"
          >
            {/* Activity step icon matching the screenshot's green badge */}
            <svg viewBox="0 0 20 20" className="w-3.5 h-3.5 group-hover:hidden" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="14" height="14" rx="3" />
              <path d="M6.5 13.5l2.5-3 2 1.8 2.8-4.3" />
            </svg>
            <Plus className="w-3.5 h-3.5 hidden group-hover:block" />
          </button>
        </div>

        {/* Circular Progress Donut matching the screenshot (Green left-top arc, White right-bottom arc) */}
        <div className="flex-1 flex items-center justify-center -mt-1">
          <button
            type="button"
            onClick={() => onAddSteps(250)}
            title={`${steps.toLocaleString()} / ${stepsGoal.toLocaleString()} steps — Click to add +250`}
            className="relative w-[94px] h-[94px] sm:w-[108px] sm:h-[108px] flex items-center justify-center cursor-pointer group focus:outline-none"
          >
            <svg viewBox="0 0 108 108" className="w-full h-full">
              <defs>
                <linearGradient id="steps-green-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#89DB46" />
                  <stop offset="100%" stopColor="#65B32B" />
                </linearGradient>
              </defs>
              {/* Remainder track (crisp white in dark mode, matching screenshot) */}
              <circle
                cx="54"
                cy="54"
                r={radius}
                fill="none"
                className="stroke-neutral-200 dark:stroke-[#F3F3F3]"
                strokeWidth="9.5"
              />
              {/* Completed progress arc starting at bottom (90deg) sweeping clockwise through left and top */}
              <circle
                cx="54"
                cy="54"
                r={radius}
                fill="none"
                stroke="url(#steps-green-grad)"
                strokeWidth="10"
                strokeDasharray={`${greenLength} ${circumference}`}
                strokeLinecap="round"
                transform="rotate(92 54 54)"
                className="transition-all duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-[19px] font-bold leading-tight text-neutral-900 dark:text-white tabular-nums group-hover:scale-105 transition-transform">
                {steps.toLocaleString()}
              </span>
              <span className="text-[11px] font-medium text-neutral-500 dark:text-[#C8C8C8] mt-0.5">
                Steps
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* 4. SLEEP CARD */}
      <div
        className={`liquid-glass flex flex-col justify-between rounded-[20px] p-3.5 sm:p-4 h-[154px] sm:h-[166px] transition-all duration-200 bg-transparent ${
          isHighlighted('sleep hrs rest') ? 'ring-2 ring-[#4E6BA6]' : ''
        }`}
      >
        <div className="flex items-center justify-between">
          <span className="text-[12.5px] sm:text-[13px] font-medium text-[#E8E8E8]">
            Sleep
          </span>
          <div className="liquid-glass-orb-blue w-7 h-7 rounded-full flex items-center justify-center text-white">
            <Moon className="w-3.5 h-3.5 stroke-[2]" />
          </div>
        </div>

        {/* Symmetric Sleep Cycle Equalizer Bars */}
        <div className="relative flex-1 flex items-center justify-center my-0.5">
          {hoveredSleepBar !== null && (
            <div className="absolute -top-1 left-1/2 -translate-x-1/2 z-10 px-2 py-0.5 rounded-md bg-[#2A2A2A] border border-white/15 text-[10px] font-medium text-white whitespace-nowrap shadow-md tabular-nums pointer-events-none">
              {SLEEP_BARS[hoveredSleepBar].label} · {SLEEP_BARS[hoveredSleepBar].stage} ({SLEEP_BARS[hoveredSleepBar].mins}m)
            </div>
          )}
          <div className="flex items-center justify-center gap-[4px] sm:gap-[7px] h-[56px] sm:h-[64px] w-full px-0.5 sm:px-2">
            {SLEEP_BARS.map((bar, idx) => (
              <button
                key={bar.label}
                type="button"
                aria-label={`${bar.label}: ${bar.stage} sleep`}
                onMouseEnter={() => setHoveredSleepBar(idx)}
                onMouseLeave={() => setHoveredSleepBar(null)}
                onFocus={() => setHoveredSleepBar(idx)}
                onBlur={() => setHoveredSleepBar(null)}
                className="group relative flex items-center justify-center h-full px-[2px] cursor-pointer focus:outline-none"
              >
                <span
                  style={{ height: `${bar.height}%` }}
                  className={`block w-[2.8px] rounded-full transition-transform duration-150 group-hover:scale-y-110 ${
                    bar.accent
                      ? 'bg-[#4E6BA6]'
                      : 'bg-neutral-400 dark:bg-[#D1D5DB]'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-baseline gap-1.5">
          <span className="text-[22px] font-semibold leading-none tracking-tight text-[#4E6BA6] tabular-nums">
            {sleepHours.toFixed(1)}
          </span>
          <span className="text-[11.5px] font-normal text-neutral-500 dark:text-[#CFCFCF]">
            hrs/day
          </span>
        </div>
      </div>
    </div>
  );
};
