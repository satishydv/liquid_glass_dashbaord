import React, { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  ChevronDown,
  Share2,
  X,
  Check,
} from 'lucide-react';
import {
  MetallicAiNoteIcon,
  MetallicForecastIcon,
  MetallicInsightsBulbIcon,
  MetallicWarningIcon,
} from './SculptedIcons';
import { useToast } from './ToastContext';

type DateRangeKey = 'mar-apr' | 'feb-mar' | 'jan-feb';
type GenderFilter = 'All Genders' | 'Female' | 'Male' | 'Other';

interface RangeDataset {
  label: string;
  totalActive: string;
  totalDelta: string;
  newUsers: string;
  newDelta: string;
  engagementTime: string;
  engagementDelta: string;
  engagementScore: number;
  satisfactionScore: number;
  qualityScore: number;
  dayPct: number;
  morningPct: number;
  eveningPct: number;
  activeSeries: number[]; // 16 ticks: days 1,3,5...31 (in k)
}

const DATASETS: Record<DateRangeKey, RangeDataset> = {
  'mar-apr': {
    label: 'March 1 - April 1',
    totalActive: '200.9k',
    totalDelta: '+6%',
    newUsers: '74.2k',
    newDelta: '-4%',
    engagementTime: '13.2m',
    engagementDelta: '+12%',
    engagementScore: 82,
    satisfactionScore: 41,
    qualityScore: 64,
    dayPct: 28,
    morningPct: 60,
    eveningPct: 12,
    activeSeries: [38, 98, 98, 38, 38, 101, 101, 158, 158, 220, 220, 158, 158, 98, 98, 158],
  },
  'feb-mar': {
    label: 'February 1 - March 1',
    totalActive: '189.4k',
    totalDelta: '+4%',
    newUsers: '77.3k',
    newDelta: '+2%',
    engagementTime: '11.8m',
    engagementDelta: '+8%',
    engagementScore: 76,
    satisfactionScore: 48,
    qualityScore: 61,
    dayPct: 31,
    morningPct: 54,
    eveningPct: 15,
    activeSeries: [34, 82, 88, 45, 42, 92, 96, 142, 148, 198, 204, 146, 138, 86, 92, 142],
  },
  'jan-feb': {
    label: 'January 1 - February 1',
    totalActive: '182.1k',
    totalDelta: '+9%',
    newUsers: '75.8k',
    newDelta: '+5%',
    engagementTime: '10.9m',
    engagementDelta: '+6%',
    engagementScore: 71,
    satisfactionScore: 52,
    qualityScore: 58,
    dayPct: 33,
    morningPct: 50,
    eveningPct: 17,
    activeSeries: [28, 72, 76, 40, 36, 84, 88, 128, 132, 184, 188, 134, 126, 78, 84, 130],
  },
};

const ACTIVE_DAYS = [1, 3, 5, 7, 9, 11, 13, 15, 17, 19, 21, 23, 25, 27, 29, 31];

const HEATMAP_ROWS = ['6pm', '8pm', '4am', '12am', '8am', '4am', '00am'];
const HEATMAP_DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

// 0 = <500 (hatched), 1 = >1000 (medium indigo), 2 = >5000 (bright violet)
const HEATMAP_GRID: number[][] = [
  [0, 2, 1, 1, 2, 2, 0],
  [1, 1, 2, 1, 2, 0, 2],
  [1, 2, 2, 0, 0, 2, 0],
  [2, 1, 1, 2, 0, 2, 0],
  [0, 2, 0, 1, 2, 2, 2],
  [2, 0, 0, 1, 2, 1, 0],
  [2, 0, 2, 1, 0, 2, 2],
];

const AUDIENCE_BY_GENDER: Record<
  GenderFilter,
  { total: string; items: { label: string; pct: number; color: string; hatched?: boolean }[] }
> = {
  'All Genders': {
    total: '201k',
    items: [
      { label: '18 - 24 years', pct: 40, color: '#3B3B45', hatched: true },
      { label: '25 - 40 years', pct: 25, color: '#4B4184' },
      { label: '41 - 55 years', pct: 20, color: '#6E5DE7' },
      { label: '56 - 65 years', pct: 10, color: '#8F7BFF' },
      { label: 'Other', pct: 5, color: '#A996FF' },
    ],
  },
  Female: {
    total: '108k',
    items: [
      { label: '18 - 24 years', pct: 43, color: '#3B3B45', hatched: true },
      { label: '25 - 40 years', pct: 26, color: '#4B4184' },
      { label: '41 - 55 years', pct: 18, color: '#6E5DE7' },
      { label: '56 - 65 years', pct: 9, color: '#8F7BFF' },
      { label: 'Other', pct: 4, color: '#A996FF' },
    ],
  },
  Male: {
    total: '84k',
    items: [
      { label: '18 - 24 years', pct: 37, color: '#3B3B45', hatched: true },
      { label: '25 - 40 years', pct: 24, color: '#4B4184' },
      { label: '41 - 55 years', pct: 22, color: '#6E5DE7' },
      { label: '56 - 65 years', pct: 11, color: '#8F7BFF' },
      { label: 'Other', pct: 6, color: '#A996FF' },
    ],
  },
  Other: {
    total: '9k',
    items: [
      { label: '18 - 24 years', pct: 46, color: '#3B3B45', hatched: true },
      { label: '25 - 40 years', pct: 28, color: '#4B4184' },
      { label: '41 - 55 years', pct: 15, color: '#6E5DE7' },
      { label: '56 - 65 years', pct: 7, color: '#8F7BFF' },
      { label: 'Other', pct: 4, color: '#A996FF' },
    ],
  },
};

const INSIGHTS_SLIDES = [
  {
    prefix: 'Improve',
    highlight: '32%',
    suffix: 'in morning engagement showing stronger routine adoption across active users.',
    litCount: 4,
  },
  {
    prefix: 'Retain',
    highlight: '24%',
    suffix: 'more weekly cohorts when workout reminders trigger before 8:00 AM local time.',
    litCount: 7,
  },
  {
    prefix: 'Boost',
    highlight: '18%',
    suffix: 'session satisfaction by streamlining onboarding steps for 18–24 age users.',
    litCount: 9,
  },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeDonutArc(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngle: number,
  endAngle: number
) {
  const startOuter = polarToCartesian(cx, cy, outerR, endAngle);
  const endOuter = polarToCartesian(cx, cy, outerR, startAngle);
  const startInner = polarToCartesian(cx, cy, innerR, endAngle);
  const endInner = polarToCartesian(cx, cy, innerR, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return [
    `M ${startOuter.x} ${startOuter.y}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 0 ${endOuter.x} ${endOuter.y}`,
    `L ${endInner.x} ${endInner.y}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 1 ${startInner.x} ${startInner.y}`,
    'Z',
  ].join(' ');
}

export const AmplitudeOverview: React.FC = () => {
  const { showToast } = useToast();
  const [dateRange, setDateRange] = useState<DateRangeKey>('mar-apr');
  const [showDateMenu, setShowDateMenu] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);

  const [selectedDayIdx, setSelectedDayIdx] = useState(5); // Day 11 (101k) default
  const [showWarning, setShowWarning] = useState(true);
  const [hoveredHeatCell, setHoveredHeatCell] = useState<{
    row: number;
    col: number;
    level: number;
  } | null>(null);

  const [insightIdx, setInsightIdx] = useState(0);
  const [genderFilter, setGenderFilter] = useState<GenderFilter>('All Genders');
  const [showGenderMenu, setShowGenderMenu] = useState(false);
  const [hoveredAudienceIdx, setHoveredAudienceIdx] = useState<number | null>(null);
  const [hoveredGaugeIdx, setHoveredGaugeIdx] = useState<number | null>(null);

  const data = DATASETS[dateRange];
  const audience = AUDIENCE_BY_GENDER[genderFilter];
  const insight = INSIGHTS_SLIDES[insightIdx];

  // Build smooth SVG path for Active Users chart (viewBox 0 0 560 210)
  const chartW = 540;
  const chartH = 175;
  const padLeft = 40;
  const padRight = 14;
  const padTop = 26;
  const padBottom = 10;
  const plotW = chartW - padLeft - padRight;
  const plotH = chartH - padTop - padBottom;

  const points = data.activeSeries.map((val, i) => {
    const x = padLeft + (i / (data.activeSeries.length - 1)) * plotW;
    const y = padTop + plotH - (val / 250) * plotH;
    return { x, y, val, day: ACTIVE_DAYS[i] };
  });

  // Smooth rounded corner polyline path matching the exact stylized plateaued curve in screenshot
  const buildSmoothPath = (pts: typeof points) => {
    if (pts.length === 0) return '';
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length - 1; i++) {
      const prev = pts[i - 1];
      const curr = pts[i];
      const next = pts[i + 1];
      const r = 10;
      const v1x = curr.x - prev.x;
      const v1y = curr.y - prev.y;
      const len1 = Math.hypot(v1x, v1y) || 1;
      const v2x = next.x - curr.x;
      const v2y = next.y - curr.y;
      const len2 = Math.hypot(v2x, v2y) || 1;
      const p1x = curr.x - (v1x / len1) * Math.min(r, len1 / 2);
      const p1y = curr.y - (v1y / len1) * Math.min(r, len1 / 2);
      const p2x = curr.x + (v2x / len2) * Math.min(r, len2 / 2);
      const p2y = curr.y + (v2y / len2) * Math.min(r, len2 / 2);
      d += ` L ${p1x.toFixed(1)} ${p1y.toFixed(1)} Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${p2x.toFixed(1)} ${p2y.toFixed(1)}`;
    }
    const last = pts[pts.length - 1];
    d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
    return d;
  };

  const linePath = buildSmoothPath(points);
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${padTop + plotH} L ${points[0].x} ${padTop + plotH} Z`;
  const activePoint = points[selectedDayIdx];

  // Audience segmented donut slices
  let runningAngle = 0;
  const gapDeg = 3.5;
  const donutSlices = audience.items.map((item) => {
    const sweep = (item.pct / 100) * 360;
    const start = runningAngle + gapDeg / 2;
    const end = runningAngle + sweep - gapDeg / 2;
    runningAngle += sweep;
    return {
      ...item,
      path: describeDonutArc(86, 86, 74, 51, start, end),
    };
  });

  // Quality Score radial gauge ticks (18 ticks spanning -102deg to +102deg)
  const totalTicks = 18;
  const litTicks = Math.round((data.qualityScore / 100) * totalTicks);
  const gaugeTicks = Array.from({ length: totalTicks }, (_, i) => {
    const angle = -102 + (i / (totalTicks - 1)) * 204;
    const isLit = i < litTicks;
    return { i, angle, isLit };
  });

  const handleShare = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}?view=ai-overview&range=${dateRange}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(shareUrl).catch(() => {
        // Fallback silently if clipboard permission is restricted in iframe
      });
    }
    setSharedCopied(true);
    showToast({
      title: 'Report link copied',
      description: `Shareable link for ${data.label} copied to clipboard.`,
      variant: 'success',
    });
    setTimeout(() => setSharedCopied(false), 2200);
  };

  return (
    <div className="w-full space-y-3.5">
      {/* TOP BAR: Amplitude Data AI Overview + Date Picker + Share Report */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-[19px] sm:text-[22px] font-medium tracking-tight text-white">
          Amplitude Data AI Overview
        </h2>

        <div className="flex items-center gap-2.5">
          {/* Date Range Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowDateMenu((s) => !s)}
              className="flex items-center gap-2 px-3 py-2 rounded-xl text-[12px] font-medium text-white/80 hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5 text-white/60" />
              <span>{data.label}</span>
              <ChevronDown className="w-3.5 h-3.5 text-white/55" />
            </button>

            {showDateMenu && (
              <div className="liquid-glass-popover right-0 mt-1.5 w-48 rounded-2xl py-1.5 text-[12px] z-40">
                {(Object.keys(DATASETS) as DateRangeKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setDateRange(key);
                      setShowDateMenu(false);
                      showToast({
                        title: 'Date range updated',
                        description: `Showing metrics for ${DATASETS[key].label}.`,
                        variant: 'info',
                      });
                    }}
                    className={`w-full px-3.5 py-2 text-left flex items-center justify-between hover:bg-white/10 cursor-pointer ${
                      dateRange === key ? 'text-[#A894FF] font-semibold' : 'text-white/80'
                    }`}
                  >
                    <span>{DATASETS[key].label}</span>
                    {dateRange === key && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Share Report Violet Pill Button */}
          <button
            type="button"
            onClick={handleShare}
            className="liquid-glass-pill inline-flex items-center gap-2 px-4 py-2 rounded-[13px] text-[12.5px] font-medium text-white bg-gradient-to-r from-[#875BFF] via-[#7A52FF] to-[#986DFF] shadow-[0_6px_22px_rgba(124,82,255,0.42)] hover:brightness-110 active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
          >
            <span>{sharedCopied ? 'Link copied' : 'Share report'}</span>
            {sharedCopied ? (
              <Check className="w-3.5 h-3.5" />
            ) : (
              <Share2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* TOP + MIDDLE BENTO GRID (9 cols Left + 3 cols Right Heatmap) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5 items-stretch">
        {/* LEFT 9 COLUMNS: 3 KPI Cards + Active Users & AI-derived Comparison */}
        <div className="xl:col-span-9 flex flex-col gap-3.5">
          {/* 3 KPI SUMMARY CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {/* Total Active Users */}
            <div className="liquid-glass rounded-[20px] p-4 flex flex-col justify-between min-h-[120px]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-white/75">
                  {/* Detailed Duotone Filled Users Icon */}
                  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
                    <defs>
                      <linearGradient id="kpi-silver-1" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C4C7D4" />
                        <stop offset="100%" stopColor="#7C808E" />
                      </linearGradient>
                      <linearGradient id="kpi-silver-dim" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#8E92A0" />
                        <stop offset="100%" stopColor="#565A66" />
                      </linearGradient>
                    </defs>
                    {/* Secondary background user */}
                    <circle cx="16.4" cy="8.4" r="2.7" fill="url(#kpi-silver-dim)" />
                    <path
                      d="M15.4 13.1c2.6 0 4.8 1.5 5.2 3.8.1.6-.4 1.1-1 1.1h-3.4"
                      fill="url(#kpi-silver-dim)"
                    />
                    {/* Primary foreground user */}
                    <circle cx="9.6" cy="7.8" r="3.4" fill="url(#kpi-silver-1)" />
                    <path
                      d="M3.4 17.6c.4-2.8 2.8-4.7 6.2-4.7s5.8 1.9 6.2 4.7c.1.7-.4 1.4-1.2 1.4H4.6c-.8 0-1.3-.7-1.2-1.4z"
                      fill="url(#kpi-silver-1)"
                    />
                  </svg>
                  <span className="text-[12.5px] font-medium">Total Active Users</span>
                </div>
                <button
                  type="button"
                  aria-label="Inspect Total Active Users"
                  onClick={() => setSelectedDayIdx(9)}
                  className="liquid-glass-circle-btn w-[34px] h-[34px] rounded-full flex items-center justify-center text-white/90 hover:text-white cursor-pointer shrink-0 group"
                >
                  <ArrowUpRight className="w-[15px] h-[15px] stroke-[2.1] transition-transform duration-150 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                </button>
              </div>
              <div className="flex items-center gap-2.5 mt-4">
                <span className="text-[32px] sm:text-[36px] font-medium tracking-tight text-white tabular-nums leading-none">
                  {data.totalActive}
                </span>
                <span className="liquid-glass-pill-brass inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-[#FFFDF5] tabular-nums [text-shadow:0_1px_1px_rgba(60,36,4,0.45)]">
                  <span className="text-[8px]">▲</span> {data.totalDelta}
                </span>
              </div>
            </div>

            {/* New Users */}
            <div className="liquid-glass rounded-[20px] p-4 flex flex-col justify-between min-h-[120px]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-white/75">
                  {/* Detailed Filled User + Plus Badge Icon */}
                  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
                    <defs>
                      <linearGradient id="kpi-silver-2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C4C7D4" />
                        <stop offset="100%" stopColor="#7C808E" />
                      </linearGradient>
                    </defs>
                    <circle cx="10.2" cy="7.6" r="3.5" fill="url(#kpi-silver-2)" />
                    <path
                      d="M3.8 17.6c.4-2.8 2.8-4.7 6.4-4.7 1.3 0 2.5.3 3.5.8a4.7 4.7 0 0 0-1.2 3.1c0 .8.2 1.6.6 2.2H5c-.8 0-1.3-.7-1.2-1.4z"
                      fill="url(#kpi-silver-2)"
                    />
                    <circle cx="16.8" cy="16.8" r="3.8" fill="#18181C" />
                    <path
                      d="M16.8 14.3v5M14.3 16.8h5"
                      stroke="#B8BCC8"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="text-[12.5px] font-medium">New Users</span>
                </div>
                <button
                  type="button"
                  aria-label="Inspect New Users"
                  onClick={() => setSelectedDayIdx(5)}
                  className="liquid-glass-circle-btn w-[34px] h-[34px] rounded-full flex items-center justify-center text-white/90 hover:text-white cursor-pointer shrink-0 group"
                >
                  <ArrowUpRight className="w-[15px] h-[15px] stroke-[2.1] transition-transform duration-150 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                </button>
              </div>
              <div className="flex items-center gap-2.5 mt-4">
                <span className="text-[32px] sm:text-[36px] font-medium tracking-tight text-white tabular-nums leading-none">
                  {data.newUsers}
                </span>
                <span
                  className={`${
                    data.newDelta.startsWith('-')
                      ? 'liquid-glass-pill-coral'
                      : 'liquid-glass-pill-brass'
                  } inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-[#FFFDF5] tabular-nums [text-shadow:0_1px_1px_rgba(60,20,8,0.45)]`}
                >
                  <span className="text-[8px]">{data.newDelta.startsWith('-') ? '▼' : '▲'}</span>{' '}
                  {data.newDelta}
                </span>
              </div>
            </div>

            {/* Engagement Time */}
            <div className="liquid-glass rounded-[20px] p-4 flex flex-col justify-between min-h-[120px]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-white/75">
                  {/* Detailed Solid Filled Clock Icon with Cutout Hands */}
                  <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
                    <defs>
                      <linearGradient id="kpi-silver-3" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#C4C7D4" />
                        <stop offset="100%" stopColor="#7A7E8C" />
                      </linearGradient>
                    </defs>
                    <circle cx="12" cy="12" r="8.6" fill="url(#kpi-silver-3)" />
                    <path
                      d="M12 7.2v5l3.2 2"
                      fill="none"
                      stroke="#16161A"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-[12.5px] font-medium">Engagement Time</span>
                </div>
                <button
                  type="button"
                  aria-label="Inspect Engagement Time"
                  onClick={() => setSelectedDayIdx(13)}
                  className="liquid-glass-circle-btn w-[34px] h-[34px] rounded-full flex items-center justify-center text-white/90 hover:text-white cursor-pointer shrink-0 group"
                >
                  <ArrowUpRight className="w-[15px] h-[15px] stroke-[2.1] transition-transform duration-150 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
                </button>
              </div>
              <div className="flex items-center gap-2.5 mt-4">
                <span className="text-[32px] sm:text-[36px] font-medium tracking-tight text-white tabular-nums leading-none">
                  {data.engagementTime}
                </span>
                <span className="liquid-glass-pill-brass inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold text-[#FFFDF5] tabular-nums [text-shadow:0_1px_1px_rgba(60,36,4,0.45)]">
                  <span className="text-[8px]">▲</span> {data.engagementDelta}
                </span>
              </div>
            </div>
          </div>

          {/* MIDDLE ROW: Active Users Line Chart + AI-derived Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 flex-1">
            {/* Active Users Chart (8 cols) */}
            <div className="lg:col-span-8 liquid-glass rounded-[20px] p-4 sm:p-5 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[15px] font-medium text-white">Active Users</h3>
                <span className="text-[11px] text-white/45 tabular-nums">
                  Day {activePoint.day} · {activePoint.val}k active
                </span>
              </div>

              <div className="relative w-full">
                <svg
                  viewBox={`0 0 ${chartW} ${chartH + 26}`}
                  className="w-full h-auto overflow-visible select-none"
                  aria-label="Active Users daily trend"
                >
                  <defs>
                    <pattern
                      id="amp-grid"
                      width="14"
                      height="14"
                      patternUnits="userSpaceOnUse"
                    >
                      <path
                        d="M 14 0 L 0 0 0 14"
                        fill="none"
                        stroke="rgba(167,139,250,0.14)"
                        strokeWidth="0.6"
                      />
                    </pattern>
                    <linearGradient id="amp-area-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#8B6BFF" stopOpacity="0.34" />
                      <stop offset="65%" stopColor="#5B3FD9" stopOpacity="0.12" />
                      <stop offset="100%" stopColor="#14121E" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="amp-beam" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#C4B5FD" stopOpacity="0.06" />
                      <stop offset="35%" stopColor="#A78BFA" stopOpacity="0.32" />
                      <stop offset="100%" stopColor="#A78BFA" stopOpacity="0.52" />
                    </linearGradient>
                    <clipPath id="amp-area-clip">
                      <path d={areaPath} />
                    </clipPath>
                    <filter id="amp-line-glow" x="-10%" y="-20%" width="120%" height="140%">
                      <feDropShadow
                        dx="0"
                        dy="0"
                        stdDeviation="3"
                        floodColor="#B79BFF"
                        floodOpacity="0.65"
                      />
                    </filter>
                  </defs>

                  {/* Y-axis labels */}
                  {[250, 200, 150, 100, 50, 0].map((tick) => {
                    const y = padTop + plotH - (tick / 250) * plotH;
                    return (
                      <text
                        key={tick}
                        x={padLeft - 10}
                        y={y + 3.5}
                        textAnchor="end"
                        className="fill-white/40 text-[9.5px] tabular-nums"
                      >
                        {tick}k
                      </text>
                    );
                  })}

                  {/* Grid pattern clipped inside area */}
                  <rect
                    x={padLeft}
                    y={padTop}
                    width={plotW}
                    height={plotH}
                    fill="url(#amp-grid)"
                    clipPath="url(#amp-area-clip)"
                  />
                  {/* Soft violet gradient under curve */}
                  <path d={areaPath} fill="url(#amp-area-fill)" />

                  {/* Luminous line curve */}
                  <path
                    d={linePath}
                    fill="none"
                    stroke="#E5DEFF"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    filter="url(#amp-line-glow)"
                  />

                  {/* Highlighted Vertical Beam for Selected Day */}
                  <g>
                    <rect
                      x={activePoint.x - 12}
                      y={Math.max(activePoint.y - 44, 2)}
                      width="24"
                      height={padTop + plotH - Math.max(activePoint.y - 44, 2) + 2}
                      rx="12"
                      fill="url(#amp-beam)"
                    />
                    {/* Floating White Callout Pill */}
                    <rect
                      x={activePoint.x - 21}
                      y={Math.max(activePoint.y - 54, 0)}
                      width="42"
                      height="21"
                      rx="10.5"
                      fill="#FFFFFF"
                    />
                    <text
                      x={activePoint.x}
                      y={Math.max(activePoint.y - 40, 14)}
                      textAnchor="middle"
                      className="fill-[#141418] text-[10px] font-bold tabular-nums"
                    >
                      {activePoint.val}k
                    </text>
                    {/* Crisp dot on line */}
                    <circle
                      cx={activePoint.x}
                      cy={activePoint.y - 21}
                      r="2.4"
                      fill="#FFFFFF"
                    />
                  </g>

                  {/* Interactive X-axis ticks + hover hit columns */}
                  {points.map((pt, idx) => {
                    const isActive = idx === selectedDayIdx;
                    return (
                      <g
                        key={pt.day}
                        className="cursor-pointer"
                        onMouseEnter={() => setSelectedDayIdx(idx)}
                        onClick={() => setSelectedDayIdx(idx)}
                      >
                        <rect
                          x={pt.x - plotW / 32}
                          y={padTop}
                          width={plotW / 16}
                          height={plotH + 24}
                          fill="transparent"
                        />
                        {isActive && (
                          <rect
                            x={pt.x - 10}
                            y={padTop + plotH + 7}
                            width="20"
                            height="17"
                            rx="6"
                            fill="#2B2A36"
                            stroke="rgba(255,255,255,0.18)"
                            strokeWidth="0.75"
                          />
                        )}
                        <text
                          x={pt.x}
                          y={padTop + plotH + 18.5}
                          textAnchor="middle"
                          className={`text-[9.5px] tabular-nums ${
                            isActive ? 'fill-white font-semibold' : 'fill-white/40'
                          }`}
                        >
                          {pt.day}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>
            </div>

            {/* AI-derived Comparison Card (4 cols) */}
            <div className="lg:col-span-4 liquid-glass rounded-[20px] p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3.5">
                  <h3 className="text-[14px] font-medium text-white">AI-derived Comparison</h3>
                  <button
                    type="button"
                    aria-label={showWarning ? 'Dismiss AI warning' : 'Show AI warning'}
                    onClick={() => {
                      const next = !showWarning;
                      setShowWarning(next);
                      showToast({
                        title: next ? 'Comparison alert restored' : 'Comparison alert dismissed',
                        variant: next ? 'info' : 'warning',
                      });
                    }}
                    className="text-white/45 hover:text-white transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 2 Stacked Equalizer Columns: Engagement (82) vs Satisfaction (41) */}
                <div className="grid grid-cols-2 gap-4">
                  {/* Engagement */}
                  <div>
                    <p className="text-[26px] font-medium text-white tabular-nums leading-none">
                      {data.engagementScore}
                    </p>
                    <p className="text-[11px] text-white/50 mt-1 mb-3.5">Engagement</p>
                    <div className="space-y-[5px]">
                      {Array.from({ length: 10 }, (_, idx) => {
                        const litFromBottom = Math.round(data.engagementScore / 10);
                        const isLit = 10 - idx <= litFromBottom;
                        return (
                          <div
                            key={idx}
                            className={`h-[7px] w-full rounded-[3px] transition-all duration-300 ${
                              isLit
                                ? 'bg-gradient-to-r from-[#8BE02C] via-[#9EEB42] to-[#7BD122] shadow-[0_0_8px_rgba(146,232,52,0.3)]'
                                : 'bg-white/[0.08]'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>

                  {/* Satisfaction */}
                  <div>
                    <p className="text-[26px] font-medium text-white tabular-nums leading-none">
                      {data.satisfactionScore}
                    </p>
                    <p className="text-[11px] text-white/50 mt-1 mb-3.5">Satisfaction</p>
                    <div className="space-y-[5px]">
                      {Array.from({ length: 10 }, (_, idx) => {
                        const litFromBottom = Math.round(data.satisfactionScore / 10);
                        const isLit = 10 - idx <= litFromBottom;
                        return (
                          <div
                            key={idx}
                            className={`h-[7px] w-full rounded-[3px] transition-all duration-300 ${
                              isLit
                                ? 'bg-gradient-to-r from-[#EA4C23] via-[#F95D32] to-[#D93818] shadow-[0_0_8px_rgba(244,88,46,0.32)]'
                                : 'bg-white/[0.08]'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>

              {/* Warning Note */}
              {showWarning && (
                <div className="mt-4 rounded-[14px] bg-white/[0.03] border border-white/[0.07] px-3 py-2.5 flex items-start gap-2.5">
                  <MetallicWarningIcon className="w-[18px] h-[18px] mt-0.5" />
                  <p className="text-[11px] leading-[1.45] text-white/60">
                    <strong className="text-white font-semibold">Warning:</strong> Users are
                    willing to engage, but experience does not consistently meet expectations.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT 3 COLUMNS: User Activity Heatmap */}
        <div className="xl:col-span-3 liquid-glass rounded-[20px] p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-[15px] font-medium text-white">User Activity Heatmap</h3>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] text-white/60 mb-3">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-[3px]"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(-45deg, #24242b 0 2px, #353540 2px 4px)',
                  }}
                />
                &lt;500 users
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-[#4E4978]" />
                &gt;1000 users
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-[3px] bg-[#8E7BFF]" />
                &gt;5000 users
              </span>
            </div>

            {/* 7x7 Heatmap Matrix */}
            <div className="relative">
              {hoveredHeatCell && (
                <div className="absolute -top-7 right-0 z-20 px-2 py-0.5 rounded-md bg-[#24242C] border border-white/15 text-[10px] text-white tabular-nums shadow-lg pointer-events-none">
                  {HEATMAP_DAYS[hoveredHeatCell.col]} {HEATMAP_ROWS[hoveredHeatCell.row]} ·{' '}
                  {hoveredHeatCell.level === 2
                    ? '5,420 users'
                    : hoveredHeatCell.level === 1
                      ? '2,180 users'
                      : '340 users'}
                </div>
              )}

              <div className="space-y-1.5">
                {HEATMAP_GRID.map((rowVals, rIdx) => (
                  <div key={`${HEATMAP_ROWS[rIdx]}-${rIdx}`} className="flex items-center gap-1.5">
                    <span className="w-8 text-[9.5px] text-white/45 text-right pr-1 tabular-nums shrink-0">
                      {HEATMAP_ROWS[rIdx]}
                    </span>
                    <div className="grid grid-cols-7 gap-1.5 flex-1">
                      {rowVals.map((level, cIdx) => (
                        <button
                          key={cIdx}
                          type="button"
                          aria-label={`${HEATMAP_DAYS[cIdx]} ${HEATMAP_ROWS[rIdx]}`}
                          onMouseEnter={() =>
                            setHoveredHeatCell({ row: rIdx, col: cIdx, level })
                          }
                          onMouseLeave={() => setHoveredHeatCell(null)}
                          className={`aspect-square w-full rounded-[5px] transition-transform duration-150 hover:scale-110 cursor-pointer ${
                            level === 2
                              ? 'bg-[#8F7BFF] shadow-[inset_0_1px_1px_rgba(255,255,255,0.35)]'
                              : level === 1
                                ? 'bg-[#4D4774]'
                                : ''
                          }`}
                          style={
                            level === 0
                              ? {
                                  backgroundImage:
                                    'repeating-linear-gradient(-45deg, #1d1d22 0 2px, #2b2b33 2px 4px)',
                                }
                              : undefined
                          }
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Day X-axis */}
              <div className="flex items-center gap-1.5 mt-2">
                <span className="w-8 shrink-0" />
                <div className="grid grid-cols-7 gap-1.5 flex-1 text-center">
                  {HEATMAP_DAYS.map((d) => (
                    <span key={d} className="text-[9.5px] text-white/45">
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 3-Segment Distribution Bar */}
            <div className="flex items-center gap-1.5 mt-4 h-[5px] w-full">
              <div
                style={{ width: `${data.dayPct}%` }}
                className="h-full rounded-full bg-[#8E7BFF]"
              />
              <div
                style={{ width: `${data.morningPct}%` }}
                className="h-full rounded-full bg-[#9EEB42]"
              />
              <div
                style={{ width: `${data.eveningPct}%` }}
                className="h-full rounded-full bg-white/25"
              />
            </div>

            {/* 3 Percentages */}
            <div className="grid grid-cols-3 gap-2 mt-3 tabular-nums">
              <div>
                <p className="text-[15px] font-medium text-white">{data.dayPct}%</p>
                <p className="text-[10px] text-white/45">Day time</p>
              </div>
              <div>
                <p className="text-[15px] font-medium text-white">{data.morningPct}%</p>
                <p className="text-[10px] text-white/45">Morning time</p>
              </div>
              <div>
                <p className="text-[15px] font-medium text-white">{data.eveningPct}%</p>
                <p className="text-[10px] text-white/45">Evening time</p>
              </div>
            </div>
          </div>

          {/* AI Forecast Footer */}
          <div className="mt-4 rounded-[14px] bg-white/[0.03] border border-white/[0.07] px-3 py-2.5 flex items-start gap-2.5">
            <MetallicForecastIcon className="w-[18px] h-[18px] mt-0.5" />
            <p className="text-[10.5px] leading-[1.45] text-white/60">
              <strong className="text-white font-semibold">AI forecast:</strong> Based on current
              visit patterns, morning usage may grow by +6–9%, while evening engagement is likely
              to continue declining.
            </p>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW: Insights (3 cols) + Audience (6 cols) + Quality Score (3 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5">
        {/* 1. VIBRANT PURPLE INSIGHTS CARD */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => {
            const nextIdx = (insightIdx + 1) % INSIGHTS_SLIDES.length;
            setInsightIdx(nextIdx);
            showToast({
              title: `AI Insight ${nextIdx + 1} of ${INSIGHTS_SLIDES.length}`,
              description: `${INSIGHTS_SLIDES[nextIdx].prefix} ${INSIGHTS_SLIDES[nextIdx].highlight} engagement opportunity.`,
              variant: 'accent',
            });
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setInsightIdx((i) => (i + 1) % INSIGHTS_SLIDES.length);
            }
          }}
          title="Click to cycle AI insights"
          className="lg:col-span-3 relative overflow-hidden rounded-[22px] p-5 flex flex-col justify-between min-h-[228px] cursor-pointer group select-none"
          style={{
            background:
              'linear-gradient(145deg, #9878FF 0%, #7C58FF 48%, #6B47F5 100%)',
            boxShadow:
              'inset 0 1px 1.5px rgba(255,255,255,0.45), 0 14px 34px rgba(114, 76, 255, 0.34)',
          }}
        >
          {/* Decorative Sparkle Stars top-right */}
          <svg
            viewBox="0 0 120 90"
            className="pointer-events-none absolute top-0 right-0 w-28 h-24 opacity-85"
            aria-hidden="true"
          >
            <circle cx="88" cy="24" r="1.5" fill="#FFFFFF" fillOpacity="0.8" />
            <circle cx="102" cy="36" r="1.8" fill="#FFFFFF" fillOpacity="0.9" />
            <circle cx="72" cy="14" r="1.1" fill="#FFFFFF" fillOpacity="0.6" />
            <circle cx="96" cy="54" r="1.2" fill="#FFFFFF" fillOpacity="0.65" />
            <circle cx="64" cy="40" r="1" fill="#FFFFFF" fillOpacity="0.5" />
            <path
              d="M84 42l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z"
              fill="#FFFFFF"
              fillOpacity="0.92"
            />
            <path
              d="M104 16l1 3 3 1-3 1-1 3-1-3-3-1 3-1 1-3z"
              fill="#FFFFFF"
              fillOpacity="0.7"
            />
          </svg>

          <div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/18 backdrop-blur-xs border border-white/25 text-[11px] font-medium text-white shadow-[inset_0_1px_0.5px_rgba(255,255,255,0.35)]">
              <MetallicInsightsBulbIcon className="w-[15px] h-[15px]" active />
              Insights
            </span>

            <p className="mt-5 text-[17px] sm:text-[18px] font-normal leading-[1.38] text-white">
              {insight.prefix}{' '}
              <span className="inline-flex items-center justify-center rounded-full bg-white text-[#7652F8] font-bold px-2.5 py-0.5 text-[15px] tabular-nums shadow-sm mx-0.5 align-baseline">
                {insight.highlight}
              </span>{' '}
              {insight.suffix}
            </p>
          </div>

          {/* Segmented Progress Pills at bottom */}
          <div className="grid grid-cols-10 gap-1.5 mt-5">
            {Array.from({ length: 10 }, (_, i) => (
              <span
                key={i}
                className={`h-[14px] rounded-[5px] transition-all duration-300 ${
                  i < insight.litCount ? 'bg-white shadow-xs' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* 2. AUDIENCE CARD */}
        <div className="lg:col-span-5 xl:col-span-6 liquid-glass rounded-[22px] p-4 sm:p-5 flex flex-col justify-between min-h-[228px]">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h3 className="text-[15px] font-medium text-white">Audience</h3>

            {/* Gender Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowGenderMenu((s) => !s)}
                className="liquid-glass-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] hover:bg-white/[0.08] text-[11.5px] font-medium text-white/85 cursor-pointer"
              >
                <span>{genderFilter}</span>
                <ChevronDown className="w-3.5 h-3.5 text-white/55" />
              </button>

              {showGenderMenu && (
                <div className="liquid-glass-popover right-0 mt-1.5 w-36 rounded-2xl py-1 text-[12px] z-40">
                  {(['All Genders', 'Female', 'Male', 'Other'] as GenderFilter[]).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => {
                        setGenderFilter(g);
                        setShowGenderMenu(false);
                        showToast({
                          title: 'Audience filter applied',
                          description: `Viewing breakdown for ${g}.`,
                          variant: 'info',
                        });
                      }}
                      className={`w-full px-3 py-1.5 text-left hover:bg-white/10 cursor-pointer ${
                        genderFilter === g ? 'text-[#A894FF] font-semibold' : 'text-white/80'
                      }`}
                    >
                      {g}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-[172px_1fr] gap-5 items-center flex-1">
            {/* Segmented Donut Chart */}
            <div className="relative w-[164px] h-[164px] mx-auto">
              <svg viewBox="0 0 172 172" className="w-full h-full">
                <defs>
                  <pattern
                    id="aud-hatch"
                    width="6"
                    height="6"
                    patternTransform="rotate(45 0 0)"
                    patternUnits="userSpaceOnUse"
                  >
                    <rect width="6" height="6" fill="#23232A" />
                    <line x1="0" y1="0" x2="0" y2="6" stroke="#393944" strokeWidth="2.4" />
                  </pattern>
                </defs>
                {donutSlices.map((slice, idx) => (
                  <path
                    key={slice.label}
                    d={slice.path}
                    fill={slice.hatched ? 'url(#aud-hatch)' : slice.color}
                    stroke={
                      hoveredAudienceIdx === idx
                        ? '#FFFFFF'
                        : 'rgba(255,255,255,0.08)'
                    }
                    strokeWidth={hoveredAudienceIdx === idx ? '1.4' : '0.6'}
                    className="transition-all duration-200 cursor-pointer"
                    style={{
                      transformOrigin: '86px 86px',
                      transform: hoveredAudienceIdx === idx ? 'scale(1.03)' : 'scale(1)',
                    }}
                    onMouseEnter={() => setHoveredAudienceIdx(idx)}
                    onMouseLeave={() => setHoveredAudienceIdx(null)}
                  />
                ))}
              </svg>
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[24px] font-medium text-white tabular-nums leading-none">
                  {hoveredAudienceIdx !== null
                    ? `${audience.items[hoveredAudienceIdx].pct}%`
                    : audience.total}
                </span>
                <span className="text-[11px] text-white/50 mt-1">
                  {hoveredAudienceIdx !== null
                    ? audience.items[hoveredAudienceIdx].label
                    : 'Total'}
                </span>
              </div>
            </div>

            {/* Age Breakdown + AI Note */}
            <div className="flex flex-col justify-between h-full gap-3">
              <div className="space-y-2">
                {audience.items.map((item, idx) => (
                  <div
                    key={item.label}
                    onMouseEnter={() => setHoveredAudienceIdx(idx)}
                    onMouseLeave={() => setHoveredAudienceIdx(null)}
                    className={`flex items-center gap-2 text-[11.5px] cursor-pointer transition-opacity ${
                      hoveredAudienceIdx !== null && hoveredAudienceIdx !== idx
                        ? 'opacity-50'
                        : 'opacity-100'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: item.hatched ? '#525260' : item.color }}
                    />
                    <span className="text-white/65 whitespace-nowrap">{item.label}</span>
                    <span className="flex-1 border-b border-dotted border-white/15 mx-1" />
                    <span className="text-white font-medium tabular-nums">{item.pct}%</span>
                  </div>
                ))}
              </div>

              <div className="rounded-[14px] bg-white/[0.03] border border-white/[0.07] px-3 py-2.5 flex items-start gap-2.5">
                <MetallicAiNoteIcon className="w-[18px] h-[18px] mt-0.5" />
                <p className="text-[10.5px] leading-[1.45] text-white/60">
                  <strong className="text-white font-semibold">AI note:</strong> The audience is
                  skewed toward younger, habit-driven users.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. QUALITY SCORE SEMICIRCULAR RADIAL GAUGE CARD */}
        <div className="lg:col-span-4 xl:col-span-3 liquid-glass rounded-[22px] p-4 sm:p-5 flex flex-col justify-between min-h-[228px]">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[15px] font-medium text-white">Quality Score</h3>
            <button
              type="button"
              aria-label="Quality Score details"
              onClick={() =>
                setDateRange((prev) =>
                  prev === 'mar-apr' ? 'feb-mar' : prev === 'feb-mar' ? 'jan-feb' : 'mar-apr'
                )
              }
              className="liquid-glass-circle-btn w-[34px] h-[34px] rounded-full flex items-center justify-center text-white/90 hover:text-white cursor-pointer shrink-0 group"
            >
              <ArrowUpRight className="w-[15px] h-[15px] stroke-[2.1] transition-transform duration-150 group-hover:translate-x-[1px] group-hover:-translate-y-[1px]" />
            </button>
          </div>

          <div className="relative flex items-center justify-center flex-1 pt-2">
            <svg
              viewBox="0 0 220 142"
              className="w-full max-w-[228px] h-auto overflow-visible"
              aria-label={`Quality Score ${data.qualityScore}%`}
            >
              <defs>
                <linearGradient id="qs-tick-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#B49EFF" />
                  <stop offset="100%" stopColor="#7C5CFF" />
                </linearGradient>
              </defs>

              {gaugeTicks.map((tick) => (
                <g
                  key={tick.i}
                  transform={`rotate(${tick.angle} 110 116)`}
                  onMouseEnter={() => setHoveredGaugeIdx(tick.i)}
                  onMouseLeave={() => setHoveredGaugeIdx(null)}
                  className="cursor-pointer"
                >
                  <rect
                    x="104.5"
                    y="18"
                    width="11"
                    height="30"
                    rx="4"
                    fill={tick.isLit ? 'url(#qs-tick-grad)' : '#2B2B33'}
                    opacity={hoveredGaugeIdx === tick.i ? 1 : tick.isLit ? 0.95 : 0.78}
                    className="transition-opacity duration-150"
                  />
                </g>
              ))}
            </svg>

            <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-center">
              <p className="text-[32px] font-medium text-white tabular-nums leading-none">
                {hoveredGaugeIdx !== null
                  ? `${Math.round(((hoveredGaugeIdx + 1) / totalTicks) * 100)}%`
                  : `${data.qualityScore}%`}
              </p>
              <p className="text-[11.5px] text-white/50 mt-1.5 whitespace-nowrap">
                Average Score
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
