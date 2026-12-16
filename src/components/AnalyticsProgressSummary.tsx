import React, { useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import { useToast } from './ToastContext';

type RangeKey = '7d' | '30d' | '90d';

interface RiskSlice {
  label: string;
  count: number;
  pct: number;
  color: string;
}

interface RangeMetrics {
  label: string;
  comparison: string;
  totalDocuments: number;
  totalDelta: string;
  totalFilledCells: number;
  reportsReady: number;
  reportsDelta: string;
  reportsDaily: number[];
  defaultBarIdx: number;
  needsAttention: number;
  attentionDelta: string;
  attentionSeries: number[];
  defaultPointIdx: number;
  highRiskFindings: number;
  highRiskDelta: string;
  riskSlices: RiskSlice[];
}

const RANGE_DATA: Record<RangeKey, RangeMetrics> = {
  '7d': {
    label: 'Last 7 days',
    comparison: 'vs previous 7 days',
    totalDocuments: 248,
    totalDelta: '18.4%',
    totalFilledCells: 58,
    reportsReady: 86,
    reportsDelta: '12.7%',
    reportsDaily: [13, 17, 7, 13, 10, 18, 11],
    defaultBarIdx: 5,
    needsAttention: 24,
    attentionDelta: '23.3%',
    attentionSeries: [32, 42, 28, 35, 27, 24, 22],
    defaultPointIdx: 5,
    highRiskFindings: 12,
    highRiskDelta: '9.1%',
    riskSlices: [
      { label: 'Liability', count: 5, pct: 42, color: '#92B4F8' },
      { label: 'Termination', count: 4, pct: 33, color: '#F4DC66' },
      { label: 'Payment', count: 3, pct: 25, color: '#E5A3CA' },
    ],
  },
  '30d': {
    label: 'Last 30 days',
    comparison: 'vs previous 30 days',
    totalDocuments: 912,
    totalDelta: '22.6%',
    totalFilledCells: 71,
    reportsReady: 342,
    reportsDelta: '16.2%',
    reportsDaily: [42, 54, 38, 49, 44, 62, 53],
    defaultBarIdx: 5,
    needsAttention: 68,
    attentionDelta: '14.8%',
    attentionSeries: [29, 36, 33, 25, 31, 22, 19],
    defaultPointIdx: 5,
    highRiskFindings: 39,
    highRiskDelta: '11.4%',
    riskSlices: [
      { label: 'Liability', count: 17, pct: 44, color: '#92B4F8' },
      { label: 'Termination', count: 13, pct: 33, color: '#F4DC66' },
      { label: 'Payment', count: 9, pct: 23, color: '#E5A3CA' },
    ],
  },
  '90d': {
    label: 'Last 90 days',
    comparison: 'vs previous 90 days',
    totalDocuments: 2640,
    totalDelta: '29.1%',
    totalFilledCells: 82,
    reportsReady: 1024,
    reportsDelta: '19.5%',
    reportsDaily: [118, 146, 129, 158, 134, 176, 163],
    defaultBarIdx: 5,
    needsAttention: 142,
    attentionDelta: '18.7%',
    attentionSeries: [38, 34, 31, 28, 24, 21, 18],
    defaultPointIdx: 5,
    highRiskFindings: 84,
    highRiskDelta: '6.8%',
    riskSlices: [
      { label: 'Liability', count: 36, pct: 43, color: '#92B4F8' },
      { label: 'Termination', count: 28, pct: 33, color: '#F4DC66' },
      { label: 'Payment', count: 20, pct: 24, color: '#E5A3CA' },
    ],
  },
};

const DAYS_SHORT = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const DAYS_FULL = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeDonutSegment(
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
    `M ${startOuter.x.toFixed(2)} ${startOuter.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${largeArc} 0 ${endOuter.x.toFixed(2)} ${endOuter.y.toFixed(2)}`,
    `L ${endInner.x.toFixed(2)} ${endInner.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${largeArc} 1 ${startInner.x.toFixed(2)} ${startInner.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

function buildSmoothSpline(pts: { x: number; y: number }[]) {
  if (pts.length === 0) return '';
  if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
  let d = `M ${pts[0].x.toFixed(2)} ${pts[0].y.toFixed(2)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[Math.max(0, i - 1)];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(pts.length - 1, i + 2)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`;
  }
  return d;
}

export const AnalyticsProgressSummary: React.FC = () => {
  const { showToast } = useToast();
  const uid = useId().replace(/:/g, '');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [range, setRange] = useState<RangeKey>('7d');
  const [showRangeMenu, setShowRangeMenu] = useState(false);

  // Interactive document scan state
  const [extraDocs, setExtraDocs] = useState(0);
  const [extraReports, setExtraReports] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [lastScannedName, setLastScannedName] = useState<string | null>(null);

  // Interactive chart inspection state
  const [hoveredWaffleIdx, setHoveredWaffleIdx] = useState<number | null>(null);
  const [activeBarIdx, setActiveBarIdx] = useState<number | null>(null);
  const [activeSplineIdx, setActiveSplineIdx] = useState<number | null>(null);
  const [hoveredRiskIdx, setHoveredRiskIdx] = useState<number | null>(null);

  const metrics = RANGE_DATA[range];
  const totalDocsCount = metrics.totalDocuments + extraDocs;
  const reportsReadyCount = metrics.reportsReady + extraReports;
  const selectedBarIdx = activeBarIdx ?? metrics.defaultBarIdx;
  const selectedSplineIdx = activeSplineIdx ?? metrics.defaultPointIdx;

  // Waffle grid: 15 cols x 6 rows (90 cells) filled bottom-up, left-to-right
  const waffleCols = 15;
  const waffleRows = 6;
  const totalCells = waffleCols * waffleRows;
  const filledCount = Math.min(totalCells, metrics.totalFilledCells + extraDocs);

  // Reports Ready bar scale
  const maxReportBar = Math.max(1, ...metrics.reportsDaily);

  // Needs Attention spline chart geometry
  const splineW = 166;
  const splineH = 82;
  const spPadL = 18;
  const spPadR = 10;
  const spPadT = 14;
  const spPadB = 6;
  const spPlotW = splineW - spPadL - spPadR;
  const spPlotH = splineH - spPadT - spPadB;
  const spMaxY = 46;

  const splinePoints = metrics.attentionSeries.map((val, i) => {
    const x = spPadL + (i / (metrics.attentionSeries.length - 1)) * spPlotW;
    const y = spPadT + spPlotH - (Math.min(spMaxY, val) / spMaxY) * spPlotH;
    return { x, y, val, day: DAYS_FULL[i], short: DAYS_SHORT[i] };
  });

  const splinePath = buildSmoothSpline(splinePoints);
  const splineAreaPath = `${splinePath} L ${splinePoints[splinePoints.length - 1].x.toFixed(2)} ${(spPadT + spPlotH).toFixed(2)} L ${splinePoints[0].x.toFixed(2)} ${(spPadT + spPlotH).toFixed(2)} Z`;
  const activeSplinePt = splinePoints[selectedSplineIdx] ?? splinePoints[5];

  // High-Risk Findings donut slices
  let runningAngle = -105; // places 5 (42%) left-bottom, 4 (33%) bottom-right, 3 (25%) top-right
  const sliceGap = 5;
  const donutSlices = metrics.riskSlices.map((slice) => {
    const sweep = (slice.pct / 100) * 360;
    const start = runningAngle + sliceGap / 2;
    const end = runningAngle + sweep - sliceGap / 2;
    const mid = (start + end) / 2;
    runningAngle += sweep;
    const labelPos = polarToCartesian(52, 52, 32.5, mid);
    return {
      ...slice,
      path: describeDonutSegment(52, 52, 44, 21, start, end),
      activePath: describeDonutSegment(52, 52, 46.5, 20, start, end),
      labelPos,
    };
  });

  const runAnalysis = (fileName?: string) => {
    const resolvedName = fileName ?? `Health_Assessment_${totalDocsCount + 1}.pdf`;
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setExtraDocs((n) => n + 1);
      setExtraReports((n) => n + 1);
      setLastScannedName(resolvedName);
      showToast({
        title: 'Document analyzed',
        description: `${resolvedName} processed — risks & insights updated.`,
        variant: 'success',
      });
    }, 320);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      runAnalysis(file.name);
      e.target.value = '';
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      runAnalysis(file.name);
    }
  };

  return (
    <section
      aria-label="Overall Progress Summary"
      className="grid grid-cols-1 lg:grid-cols-[228px_1fr] gap-4 items-stretch"
    >
      {/* LEFT CARD: Upload & Analyze Document */}
      <div className="liquid-glass rounded-[22px] p-3.5 flex flex-col justify-between gap-3.5">
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx,.txt,.csv,.json"
          onChange={handleFileChange}
          className="hidden"
          aria-label="Upload a document to analyze"
        />

        {/* Inner Dashed Dropzone */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex-1 min-h-[142px] rounded-[16px] border border-dashed transition-all duration-150 flex flex-col items-center justify-center px-3 py-4 cursor-pointer select-none ${
            isDragging
              ? 'border-[#8B7CFF] bg-[#7C6AFF]/12 scale-[1.01]'
              : 'border-white/18 bg-white/[0.015] hover:border-white/32 hover:bg-white/[0.03]'
          }`}
        >
          {/* Sculpted 3D Cloud + Blue Folder + Floating Document Sheets SVG */}
          <svg
            viewBox="0 0 112 104"
            className={`w-[86px] h-[80px] transition-transform duration-200 ${
              isAnalyzing ? 'scale-95 opacity-80' : 'hover:-translate-y-0.5'
            }`}
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`cloud-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="65%" stopColor="#E6EAFF" />
                <stop offset="100%" stopColor="#B8C4F8" />
              </linearGradient>
              <linearGradient id={`folder-back-${uid}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#5D6FFF" />
                <stop offset="100%" stopColor="#3B49D8" />
              </linearGradient>
              <linearGradient id={`folder-front-${uid}`} x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0%" stopColor="#6588FF" />
                <stop offset="55%" stopColor="#435CFF" />
                <stop offset="100%" stopColor="#2E3ED4" />
              </linearGradient>
              <linearGradient id={`doc-sheet-${uid}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="100%" stopColor="#D7DEFA" />
              </linearGradient>
              <filter id={`cloud-glow-${uid}`} x="-25%" y="-25%" width="150%" height="150%">
                <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#6E82FF" floodOpacity="0.35" />
              </filter>
            </defs>

            {/* Soft ambient glow behind folder */}
            <ellipse cx="56" cy="84" rx="28" ry="6" fill="rgba(79, 98, 255, 0.25)" />

            {/* Cloud Body */}
            <path
              d="M36 42h39c6.6 0 12-5.1 12-11.5 0-5.9-4.5-10.7-10.3-11.4C74.5 11.4 67.4 6 59 6c-9.4 0-17.2 6.8-18.8 15.8C39.5 21.6 38.8 21.5 38 21.5c-6.6 0-12 5.2-12 11.5S29.4 42 36 42z"
              fill={`url(#cloud-${uid})`}
              filter={`url(#cloud-glow-${uid})`}
            />

            {/* Upward Upload Arrow inside Cloud */}
            <path
              d="M56 15.5l-6.8 6.8h4.2v7.2h5.2v-7.2h4.2L56 15.5z"
              fill="#465EFF"
            />

            {/* Back Folder Flap */}
            <path
              d="M34 55c0-2.2 1.8-4 4-4h10.5l3.5 3.6H74c2.2 0 4 1.8 4 4v26c0 2.2-1.8 4-4 4H38c-2.2 0-4-1.8-4-4V55z"
              fill={`url(#folder-back-${uid})`}
            />

            {/* Floating Document Sheets emerging from Folder into Cloud */}
            <g transform="rotate(-10 47 52)">
              <rect
                x="40"
                y="42"
                width="17"
                height="22"
                rx="2.5"
                fill={`url(#doc-sheet-${uid})`}
              />
              <rect x="43" y="47" width="10" height="1.6" rx="0.8" fill="#A5B4FC" />
              <rect x="43" y="51" width="8" height="1.6" rx="0.8" fill="#C7D2FE" />
            </g>
            <g transform="rotate(8 64 51)">
              <rect
                x="53"
                y="41"
                width="18"
                height="23"
                rx="2.5"
                fill={`url(#doc-sheet-${uid})`}
              />
              <rect x="56.5" y="46.5" width="11" height="1.6" rx="0.8" fill="#818CF8" />
              <rect x="56.5" y="50.5" width="9" height="1.6" rx="0.8" fill="#C7D2FE" />
            </g>

            {/* Front Folder Pocket */}
            <path
              d="M32.5 64.5c0-2 1.6-3.5 3.6-3.5h39.8c2 0 3.6 1.5 3.6 3.5l-1.5 21.5c-.2 2.2-2 4-4.2 4H38.2c-2.2 0-4-1.8-4.2-4l-1.5-21.5z"
              fill={`url(#folder-front-${uid})`}
            />
            {/* Top specular sheen on front folder lip */}
            <path
              d="M36 61.8h40"
              stroke="rgba(255,255,255,0.45)"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>

          {lastScannedName && (
            <p className="mt-1.5 max-w-full truncate text-[10px] font-medium text-[#A6B4FF] px-2">
              {lastScannedName}
            </p>
          )}
        </div>

        {/* Helper Copy + Specular Liquid-Glass CTA Button */}
        <div className="space-y-3 text-center">
          <p className="text-[11.5px] leading-[1.45] text-white/62 px-1">
            Upload a document to detect risks, gaps, and key insights instantly.
          </p>

          <button
            type="button"
            disabled={isAnalyzing}
            onClick={() => runAnalysis()}
            className="liquid-glass-analyze-btn w-full h-[42px] rounded-full text-[13px] font-medium text-white tracking-[-0.01em] flex items-center justify-center cursor-pointer disabled:opacity-75 whitespace-nowrap"
          >
            <span className="relative z-10 [text-shadow:0_1px_2px_rgba(16,20,56,0.45)]">
              {isAnalyzing ? 'Analyzing...' : 'Analyze Document'}
            </span>
          </button>
        </div>
      </div>

      {/* RIGHT CONTAINER: Overall Progress Summary + 4 KPI Cards */}
      <div className="@container liquid-glass rounded-[22px] p-4 sm:p-5 relative overflow-hidden flex flex-col justify-between gap-4">
        {/* Subtle atmospheric glass grid & soft ambient corner glow behind KPI cards */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(240px 140px at 78% 10%, rgba(124, 106, 255, 0.14), transparent 70%), radial-gradient(220px 120px at 26% 96%, rgba(86, 208, 132, 0.10), transparent 70%)',
          }}
        />
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 w-full h-full z-0 opacity-[0.07]"
        >
          <defs>
            <pattern
              id={`summary-grid-${uid}`}
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <rect
                x="1"
                y="1"
                width="24"
                height="24"
                rx="4"
                fill="none"
                stroke="white"
                strokeWidth="0.9"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#summary-grid-${uid})`} />
        </svg>

        {/* Top Header Row */}
        <div className="relative z-20 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {/* 8-Spoke Starburst Icon matching Reference */}
            <svg
              viewBox="0 0 24 24"
              className="w-[19px] h-[19px] text-white shrink-0"
              aria-hidden="true"
            >
              <path
                d="M12 2.5v19M2.5 12h19M5.3 5.3l13.4 13.4M18.7 5.3L5.3 18.7"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
            </svg>
            <h2 className="text-[16.5px] sm:text-[18.5px] font-semibold tracking-[-0.015em] text-white truncate">
              Overall Progress Summary
            </h2>
          </div>

          {/* Timeframe Selector Pill */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setShowRangeMenu((s) => !s)}
              className="liquid-glass-header-pill h-[34px] px-3.5 rounded-full inline-flex items-center gap-2 text-[12px] font-medium text-white/90 hover:text-white cursor-pointer whitespace-nowrap"
            >
              <span>{metrics.label}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 text-white/65 transition-transform duration-150 ${
                  showRangeMenu ? 'rotate-180' : ''
                }`}
              />
            </button>

            {showRangeMenu && (
              <div className="liquid-glass-popover right-0 mt-1.5 w-40 rounded-2xl py-1.5 text-[12px] z-40">
                {(Object.keys(RANGE_DATA) as RangeKey[]).map((key) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => {
                      setRange(key);
                      setActiveBarIdx(null);
                      setActiveSplineIdx(null);
                      setShowRangeMenu(false);
                      showToast({
                        title: `Summary updated to ${RANGE_DATA[key].label}`,
                        description: 'KPI totals and charts refreshed.',
                        variant: 'info',
                      });
                    }}
                    className={`w-full px-3.5 py-1.5 text-left flex items-center justify-between hover:bg-white/10 cursor-pointer ${
                      range === key ? 'text-[#9E90FF] font-semibold' : 'text-white/85'
                    }`}
                  >
                    <span>{RANGE_DATA[key].label}</span>
                    {range === key && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 4 Specular Edge Liquid-Glass KPI Cards */}
        <div className="relative z-10 grid grid-cols-1 @sm:grid-cols-2 @xl:grid-cols-4 gap-3 items-stretch">
          {/* KPI 1: Total Documents (Waffle Dot Matrix) */}
          <div className="liquid-glass-kpi rounded-[16px] p-3.5 flex flex-col justify-between min-h-[192px]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12.5px] font-medium text-white/90 truncate">
                  Total Documents
                </span>
                <span className="w-[26px] h-[26px] rounded-[8px] bg-[#2DD4BF]/16 border border-[#2DD4BF]/28 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-[#5EEAD4]" fill="none" aria-hidden="true">
                    <path d="M3.5 5h9M3.5 8h9M3.5 11h5.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
              </div>

              <p className="mt-2 text-[28px] font-semibold tracking-tight text-white tabular-nums leading-none">
                {totalDocsCount.toLocaleString()}
              </p>

              <p className="mt-2 text-[10.5px] leading-tight flex items-center gap-1 flex-wrap tabular-nums">
                <span className="inline-flex items-center gap-0.5 font-semibold text-[#34D399]">
                  <span className="text-[8.5px]">↗</span>
                  {metrics.totalDelta}
                </span>
                <span className="text-white/50">{metrics.comparison}</span>
              </p>
            </div>

            {/* 15x6 Waffle Matrix */}
            <div className="mt-3 relative">
              {hoveredWaffleIdx !== null && (
                <div className="absolute -top-6 right-0 px-2 py-0.5 rounded-md bg-[#1D1D24] border border-white/15 text-[9.5px] text-white tabular-nums shadow-md pointer-events-none z-20">
                  Batch #{hoveredWaffleIdx + 1} ·{' '}
                  {hoveredWaffleIdx < filledCount ? 'Indexed' : 'Queued'}
                </div>
              )}
              <div className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-[2.5px]">
                {Array.from({ length: totalCells }, (_, gridIdx) => {
                  const rowFromTop = Math.floor(gridIdx / waffleCols);
                  const col = gridIdx % waffleCols;
                  const rowFromBottom = waffleRows - 1 - rowFromTop;
                  const fillOrderIdx = rowFromBottom * waffleCols + col;
                  const isFilled = fillOrderIdx < filledCount;
                  return (
                    <span
                      key={gridIdx}
                      onMouseEnter={() => setHoveredWaffleIdx(fillOrderIdx)}
                      onMouseLeave={() => setHoveredWaffleIdx(null)}
                      className={`aspect-square rounded-[2px] transition-all duration-150 ${
                        isFilled
                          ? 'bg-gradient-to-b from-[#8B7BFF] to-[#6856EE] shadow-[0_0_4px_rgba(124,104,255,0.35)]'
                          : 'bg-[#8D7EFF]/16'
                      }`}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* KPI 2: Reports Ready (7-Day Vertical Rounded Bar Chart) */}
          <div className="liquid-glass-kpi rounded-[16px] p-3.5 flex flex-col justify-between min-h-[192px]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12.5px] font-medium text-white/90 truncate">
                  Reports Ready
                </span>
                <span className="w-[26px] h-[26px] rounded-[8px] bg-[#8B7BFF]/18 border border-[#8B7BFF]/30 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-[#A89BFF]" fill="none" aria-hidden="true">
                    <rect x="4" y="3" width="8" height="10" rx="1.6" stroke="currentColor" strokeWidth="1.4" />
                    <path d="M6.2 2.4h3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
              </div>

              <p className="mt-2 text-[28px] font-semibold tracking-tight text-white tabular-nums leading-none">
                {reportsReadyCount.toLocaleString()}
              </p>

              <p className="mt-2 text-[10.5px] leading-tight flex items-center gap-1 flex-wrap tabular-nums">
                <span className="inline-flex items-center gap-0.5 font-semibold text-[#34D399]">
                  <span className="text-[8.5px]">↗</span>
                  {metrics.reportsDelta}
                </span>
                <span className="text-white/50">{metrics.comparison}</span>
              </p>
            </div>

            {/* 7-Day Rounded Column Bars with Floating White Badge */}
            <div className="mt-3 pt-2">
              <div className="grid grid-cols-7 gap-1.5 items-end h-[74px]">
                {metrics.reportsDaily.map((val, idx) => {
                  const pct = Math.max(24, Math.round((val / maxReportBar) * 100));
                  const isActive = idx === selectedBarIdx;
                  return (
                    <button
                      key={`${DAYS_FULL[idx]}-${idx}`}
                      type="button"
                      aria-label={`${DAYS_FULL[idx]}: ${val} reports ready`}
                      onMouseEnter={() => setActiveBarIdx(idx)}
                      onClick={() => setActiveBarIdx(idx)}
                      className="group relative h-full flex flex-col items-center justify-end gap-1 cursor-pointer focus:outline-none"
                    >
                      <div className="relative w-full flex-1 rounded-[6px] bg-white/[0.055] flex items-end overflow-visible">
                        <div
                          style={{ height: `${pct}%` }}
                          className={`w-full rounded-[6px] transition-all duration-200 ${
                            isActive
                              ? 'bg-gradient-to-b from-[#9688FF] to-[#6B57F5] shadow-[0_0_12px_rgba(132,114,255,0.45)]'
                              : 'bg-gradient-to-b from-[#8172FA]/90 to-[#5E4CE0]/90 group-hover:from-[#9688FF] group-hover:to-[#6B57F5]'
                          }`}
                        />
                        {isActive && (
                          <span
                            style={{ bottom: `calc(${pct}% - 7px)` }}
                            className="absolute left-1/2 -translate-x-1/2 z-20 min-w-[18px] h-[18px] px-1 rounded-full bg-white text-[#141418] text-[9px] font-bold tabular-nums flex items-center justify-center shadow-[0_2px_8px_rgba(0,0,0,0.45)] pointer-events-none"
                          >
                            {val}
                          </span>
                        )}
                      </div>
                      <span
                        className={`text-[9px] leading-none tabular-nums ${
                          isActive ? 'text-white font-semibold' : 'text-white/40'
                        }`}
                      >
                        {DAYS_SHORT[idx]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* KPI 3: Needs Attention (Smooth Coral Area Spline Chart) */}
          <div className="liquid-glass-kpi rounded-[16px] p-3.5 flex flex-col justify-between min-h-[192px]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12.5px] font-medium text-white/90 truncate">
                  Needs Attention
                </span>
                <span className="w-[26px] h-[26px] rounded-[8px] bg-[#FB7185]/16 border border-[#FB7185]/28 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-[#FDA4AF]" fill="none" aria-hidden="true">
                    <path d="M8 5.2v.4M8 7.6v3.6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
              </div>

              <p className="mt-2 text-[28px] font-semibold tracking-tight text-white tabular-nums leading-none">
                {metrics.needsAttention}
              </p>

              <p className="mt-2 text-[10.5px] leading-tight flex items-center gap-1 flex-wrap tabular-nums">
                <span className="inline-flex items-center gap-0.5 font-semibold text-[#FB7185]">
                  <span className="text-[8.5px]">↘</span>
                  {metrics.attentionDelta}
                </span>
                <span className="text-white/50">{metrics.comparison}</span>
              </p>
            </div>

            {/* Smooth Coral-Peach Area Spline Chart */}
            <div className="mt-3">
              <svg
                viewBox={`0 0 ${splineW} ${splineH + 14}`}
                className="w-full h-auto overflow-visible select-none"
                aria-label="Needs attention 7-day spline"
              >
                <defs>
                  <linearGradient id={`coral-fill-${uid}`} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#F47B6A" stopOpacity="0.62" />
                    <stop offset="72%" stopColor="#D96254" stopOpacity="0.16" />
                    <stop offset="100%" stopColor="#14141A" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Y-axis ticks */}
                {[40, 30, 20, 10, 0].map((tick) => {
                  const y = spPadT + spPlotH - (tick / spMaxY) * spPlotH;
                  return (
                    <g key={tick}>
                      <line
                        x1={spPadL}
                        y1={y}
                        x2={splineW - spPadR}
                        y2={y}
                        stroke="rgba(255,255,255,0.05)"
                        strokeWidth="0.6"
                      />
                      <text
                        x={spPadL - 4}
                        y={y + 2.5}
                        textAnchor="end"
                        className="fill-white/35 text-[7.5px] tabular-nums"
                      >
                        {tick}
                      </text>
                    </g>
                  );
                })}

                {/* Area Gradient + Luminous Coral Stroke */}
                <path d={splineAreaPath} fill={`url(#coral-fill-${uid})`} />
                <path
                  d={splinePath}
                  fill="none"
                  stroke="#F78F7E"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />

                {/* Active Point + Floating White Callout Circle */}
                <g>
                  <circle
                    cx={activeSplinePt.x}
                    cy={activeSplinePt.y}
                    r="2.8"
                    fill="#FFFFFF"
                    stroke="#F47B6A"
                    strokeWidth="1.4"
                  />
                  <circle
                    cx={activeSplinePt.x}
                    cy={Math.max(8, activeSplinePt.y - 13)}
                    r="8.5"
                    fill="#FFFFFF"
                  />
                  <text
                    x={activeSplinePt.x}
                    y={Math.max(10.8, activeSplinePt.y - 10.2)}
                    textAnchor="middle"
                    className="fill-[#141418] text-[7.5px] font-bold tabular-nums"
                  >
                    {activeSplinePt.val}
                  </text>
                </g>

                {/* X-axis Labels + Hover Columns */}
                {splinePoints.map((pt, idx) => {
                  const isActive = idx === selectedSplineIdx;
                  return (
                    <g
                      key={`${pt.day}-${idx}`}
                      className="cursor-pointer"
                      onMouseEnter={() => setActiveSplineIdx(idx)}
                      onClick={() => setActiveSplineIdx(idx)}
                    >
                      <rect
                        x={pt.x - spPlotW / 14}
                        y={spPadT - 6}
                        width={spPlotW / 7}
                        height={spPlotH + 20}
                        fill="transparent"
                      />
                      <text
                        x={pt.x}
                        y={splineH + 10}
                        textAnchor="middle"
                        className={`text-[8px] tabular-nums ${
                          isActive ? 'fill-white font-semibold' : 'fill-white/40'
                        }`}
                      >
                        {pt.short}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>

          {/* KPI 4: High-Risk Findings (3-Segment Donut Chart + Legend) */}
          <div className="liquid-glass-kpi rounded-[16px] p-3.5 flex flex-col justify-between min-h-[192px]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-[12.5px] font-medium text-white/90 truncate">
                  High-Risk Findings
                </span>
                <span className="w-[26px] h-[26px] rounded-[8px] bg-[#F59E0B]/16 border border-[#F59E0B]/28 flex items-center justify-center shrink-0">
                  <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 text-[#FCD34D]" fill="none" aria-hidden="true">
                    <path
                      d="M8 2.4l4.5 1.8v3.6c0 2.9-1.9 5.3-4.5 6.1-2.6-.8-4.5-3.2-4.5-6.1V4.2L8 2.4z"
                      stroke="currentColor"
                      strokeWidth="1.35"
                    />
                    <path d="M6.4 8l1.1 1.1 2.2-2.2" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>

              <p className="mt-2 text-[28px] font-semibold tracking-tight text-white tabular-nums leading-none">
                {metrics.highRiskFindings}
              </p>

              <p className="mt-2 text-[10.5px] leading-tight flex items-center gap-1 flex-wrap tabular-nums">
                <span className="inline-flex items-center gap-0.5 font-semibold text-[#FB7185]">
                  <span className="text-[8.5px]">↘</span>
                  {metrics.highRiskDelta}
                </span>
                <span className="text-white/50">{metrics.comparison}</span>
              </p>
            </div>

            {/* Segmented Donut + Compact Vertical Legend */}
            <div className="mt-2.5 flex items-center justify-between gap-2.5">
              <div className="w-[88px] h-[88px] shrink-0">
                <svg viewBox="0 0 104 104" className="w-full h-full overflow-visible">
                  {donutSlices.map((slice, idx) => {
                    const isHovered = hoveredRiskIdx === idx;
                    return (
                      <g
                        key={slice.label}
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredRiskIdx(idx)}
                        onMouseLeave={() => setHoveredRiskIdx(null)}
                      >
                        <path
                          d={isHovered ? slice.activePath : slice.path}
                          fill={slice.color}
                          stroke={slice.color}
                          strokeWidth="2.4"
                          strokeLinejoin="round"
                          opacity={hoveredRiskIdx === null || isHovered ? 1 : 0.65}
                          className="transition-all duration-150"
                        />
                        <text
                          x={slice.labelPos.x}
                          y={slice.labelPos.y - 1}
                          textAnchor="middle"
                          className="fill-[#141418] text-[8.5px] font-bold tabular-nums pointer-events-none"
                        >
                          {slice.count}
                        </text>
                        <text
                          x={slice.labelPos.x}
                          y={slice.labelPos.y + 7}
                          textAnchor="middle"
                          className="fill-[#141418]/75 text-[6.3px] font-semibold tabular-nums pointer-events-none"
                        >
                          {slice.pct}%
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              <ul className="flex-1 min-w-0 space-y-1.5">
                {metrics.riskSlices.map((slice, idx) => {
                  const isHovered = hoveredRiskIdx === idx;
                  return (
                    <li
                      key={slice.label}
                      onMouseEnter={() => setHoveredRiskIdx(idx)}
                      onMouseLeave={() => setHoveredRiskIdx(null)}
                      className={`flex items-center gap-1.5 text-[11px] leading-tight cursor-pointer transition-colors ${
                        isHovered ? 'text-white font-semibold' : 'text-white/75'
                      }`}
                    >
                      <span
                        className="w-[7px] h-[7px] rounded-full shrink-0"
                        style={{ backgroundColor: slice.color }}
                      />
                      <span className="truncate">{slice.label}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
