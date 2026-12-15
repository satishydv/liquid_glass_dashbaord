import React, { useState } from 'react';
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  MoreVertical,
  Plus,
  Send,
  X,
} from 'lucide-react';
import { MetallicAiNoteIcon } from './SculptedIcons';
import { useToast } from './ToastContext';

type TimeframeKey = 'Monthly' | 'Quarterly' | 'Yearly';
type SpendingPeriod = 'Last 30 Days' | 'Last 90 Days' | 'This Year';
type InvoiceStatus = 'Unpaid' | 'Paid' | 'Pending';

interface MonthBar {
  month: string;
  fullMonth: string;
  totalHeight: number; // 0-1200 visual scale
  digitalRatio: number; // 0-1 fraction of outer bar filled by hatched digital capsule
  physical: number;
  digital: number;
}

interface InvoiceRow {
  id: string;
  date: string;
  dueLabel: string;
  status: InvoiceStatus;
  client: string;
  amount: number;
}

const REVENUE_BY_TIMEFRAME: Record<TimeframeKey, { bars: MonthBar[] }> = {
  Monthly: {
    bars: [
      { month: 'Jan', fullMonth: 'January, 2026', totalHeight: 1110, digitalRatio: 0.48, physical: 1412.4, digital: 418.2 },
      { month: 'Feb', fullMonth: 'February, 2026', totalHeight: 990, digitalRatio: 0.72, physical: 1180.65, digital: 512.1 },
      { month: 'Mar', fullMonth: 'March, 2026', totalHeight: 730, digitalRatio: 0.65, physical: 894.3, digital: 368.4 },
      { month: 'Apr', fullMonth: 'April, 2026', totalHeight: 1095, digitalRatio: 0.25, physical: 1368.9, digital: 264.8 },
      { month: 'May', fullMonth: 'May, 2026', totalHeight: 525, digitalRatio: 0.75, physical: 742.15, digital: 428.5 },
      { month: 'Jun', fullMonth: 'June, 2026', totalHeight: 1190, digitalRatio: 0.58, physical: 1584.2, digital: 612.9 },
      { month: 'Jul', fullMonth: 'July, 2026', totalHeight: 870, digitalRatio: 0.52, physical: 1234.54, digital: 346.32 },
      { month: 'Aug', fullMonth: 'August, 2026', totalHeight: 740, digitalRatio: 0.21, physical: 964.8, digital: 184.6 },
      { month: 'Sep', fullMonth: 'September, 2026', totalHeight: 1005, digitalRatio: 0.72, physical: 1295.4, digital: 548.2 },
      { month: 'Oct', fullMonth: 'October, 2026', totalHeight: 1140, digitalRatio: 0.41, physical: 1448.1, digital: 412.75 },
      { month: 'Nov', fullMonth: 'November, 2026', totalHeight: 365, digitalRatio: 0.63, physical: 512.4, digital: 245.1 },
      { month: 'Dec', fullMonth: 'December, 2026', totalHeight: 1185, digitalRatio: 0.54, physical: 1562.8, digital: 589.4 },
    ],
  },
  Quarterly: {
    bars: [
      { month: 'Jan', fullMonth: 'January, 2026', totalHeight: 920, digitalRatio: 0.52, physical: 3120.4, digital: 1040.2 },
      { month: 'Feb', fullMonth: 'February, 2026', totalHeight: 840, digitalRatio: 0.64, physical: 2840.1, digital: 1210.5 },
      { month: 'Mar', fullMonth: 'March, 2026', totalHeight: 1020, digitalRatio: 0.45, physical: 3490.8, digital: 1120.0 },
      { month: 'Apr', fullMonth: 'April, 2026', totalHeight: 890, digitalRatio: 0.38, physical: 3015.6, digital: 890.4 },
      { month: 'May', fullMonth: 'May, 2026', totalHeight: 710, digitalRatio: 0.68, physical: 2460.2, digital: 1180.9 },
      { month: 'Jun', fullMonth: 'June, 2026', totalHeight: 1120, digitalRatio: 0.54, physical: 3890.0, digital: 1540.3 },
      { month: 'Jul', fullMonth: 'July, 2026', totalHeight: 960, digitalRatio: 0.5, physical: 3420.5, digital: 1190.8 },
      { month: 'Aug', fullMonth: 'August, 2026', totalHeight: 820, digitalRatio: 0.34, physical: 2790.4, digital: 780.2 },
      { month: 'Sep', fullMonth: 'September, 2026', totalHeight: 1080, digitalRatio: 0.61, physical: 3680.9, digital: 1490.6 },
      { month: 'Oct', fullMonth: 'October, 2026', totalHeight: 990, digitalRatio: 0.46, physical: 3310.2, digital: 1140.5 },
      { month: 'Nov', fullMonth: 'November, 2026', totalHeight: 620, digitalRatio: 0.58, physical: 2140.0, digital: 960.3 },
      { month: 'Dec', fullMonth: 'December, 2026', totalHeight: 1170, digitalRatio: 0.52, physical: 4120.75, digital: 1680.4 },
    ],
  },
  Yearly: {
    bars: [
      { month: 'Jan', fullMonth: 'January, 2026', totalHeight: 1040, digitalRatio: 0.5, physical: 8420.0, digital: 2940.5 },
      { month: 'Feb', fullMonth: 'February, 2026', totalHeight: 950, digitalRatio: 0.62, physical: 7810.4, digital: 3420.0 },
      { month: 'Mar', fullMonth: 'March, 2026', totalHeight: 860, digitalRatio: 0.55, physical: 7120.8, digital: 2890.2 },
      { month: 'Apr', fullMonth: 'April, 2026', totalHeight: 1120, digitalRatio: 0.36, physical: 9240.1, digital: 2640.8 },
      { month: 'May', fullMonth: 'May, 2026', totalHeight: 780, digitalRatio: 0.66, physical: 6490.5, digital: 3120.4 },
      { month: 'Jun', fullMonth: 'June, 2026', totalHeight: 1180, digitalRatio: 0.58, physical: 9890.2, digital: 4180.9 },
      { month: 'Jul', fullMonth: 'July, 2026', totalHeight: 1020, digitalRatio: 0.48, physical: 8640.54, digital: 3210.32 },
      { month: 'Aug', fullMonth: 'August, 2026', totalHeight: 890, digitalRatio: 0.32, physical: 7420.6, digital: 2190.4 },
      { month: 'Sep', fullMonth: 'September, 2026', totalHeight: 1060, digitalRatio: 0.64, physical: 8910.3, digital: 3840.7 },
      { month: 'Oct', fullMonth: 'October, 2026', totalHeight: 1145, digitalRatio: 0.44, physical: 9620.8, digital: 3390.1 },
      { month: 'Nov', fullMonth: 'November, 2026', totalHeight: 690, digitalRatio: 0.56, physical: 5840.0, digital: 2480.6 },
      { month: 'Dec', fullMonth: 'December, 2026', totalHeight: 1195, digitalRatio: 0.52, physical: 10240.9, digital: 4320.5 },
    ],
  },
};

const CALENDAR_MONTHS = [
  { label: 'December, 2025', offset: 0, days: 31, baseRevenue: 1280, delta: '9.6%' },
  { label: 'January, 2026', offset: 4, days: 30, baseRevenue: 1434, delta: '12.4%' },
  { label: 'February, 2026', offset: 6, days: 28, baseRevenue: 1590, delta: '14.1%' },
];

const SPENDING_BY_PERIOD: Record<
  SpendingPeriod,
  {
    total: string;
    items: { name: string; color: string; pct: number; amount: number }[];
  }
> = {
  'Last 30 Days': {
    total: '$28,165',
    items: [
      { name: 'Activity', color: '#F58534', pct: 23, amount: 6478 },
      { name: 'Meals', color: '#45D085', pct: 18, amount: 5070 },
      { name: 'Office supplies', color: '#F2C94C', pct: 14, amount: 3943 },
      { name: 'Rewards', color: '#78B0FF', pct: 7, amount: 1972 },
      { name: 'Internet&Telephone', color: '#C2A3FF', pct: 16, amount: 1840 },
      { name: 'Other', color: '#2E2E35', pct: 22, amount: 8862 },
    ],
  },
  'Last 90 Days': {
    total: '$81,420',
    items: [
      { name: 'Activity', color: '#F58534', pct: 25, amount: 20355 },
      { name: 'Meals', color: '#45D085', pct: 19, amount: 15470 },
      { name: 'Office supplies', color: '#F2C94C', pct: 13, amount: 10585 },
      { name: 'Rewards', color: '#78B0FF', pct: 8, amount: 6514 },
      { name: 'Internet&Telephone', color: '#C2A3FF', pct: 14, amount: 11398 },
      { name: 'Other', color: '#2E2E35', pct: 21, amount: 17098 },
    ],
  },
  'This Year': {
    total: '$294,800',
    items: [
      { name: 'Activity', color: '#F58534', pct: 24, amount: 70752 },
      { name: 'Meals', color: '#45D085', pct: 20, amount: 58960 },
      { name: 'Office supplies', color: '#F2C94C', pct: 12, amount: 35376 },
      { name: 'Rewards', color: '#78B0FF', pct: 9, amount: 26532 },
      { name: 'Internet&Telephone', color: '#C2A3FF', pct: 15, amount: 44220 },
      { name: 'Other', color: '#2E2E35', pct: 20, amount: 58960 },
    ],
  },
};

const INITIAL_INVOICES: InvoiceRow[] = [
  {
    id: 'inv-1',
    date: 'Aug 9',
    dueLabel: 'in 1 week',
    status: 'Unpaid',
    client: 'Leonard Kim',
    amount: 130.0,
  },
  {
    id: 'inv-2',
    date: 'Aug 24',
    dueLabel: 'in 2 week',
    status: 'Paid',
    client: 'John Smith',
    amount: 220.0,
  },
  {
    id: 'inv-3',
    date: 'Sep 9',
    dueLabel: 'in 1 month',
    status: 'Pending',
    client: 'Anna Spirid',
    amount: 2080.0,
  },
  {
    id: 'inv-4',
    date: 'Sep 18',
    dueLabel: 'in 5 weeks',
    status: 'Paid',
    client: 'Marcus Hale',
    amount: 640.0,
  },
  {
    id: 'inv-5',
    date: 'Oct 2',
    dueLabel: 'in 2 months',
    status: 'Paid',
    client: 'Elena Frost',
    amount: 910.0,
  },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(rad),
    y: cy + r * Math.sin(rad),
  };
}

function describeParallelDonutArc(
  cx: number,
  cy: number,
  outerR: number,
  innerR: number,
  startAngle: number,
  endAngle: number,
  halfGapPx: number
) {
  const outerPadDeg = (halfGapPx / outerR) * (180 / Math.PI);
  const innerPadDeg = (halfGapPx / innerR) * (180 / Math.PI);

  const oStart = startAngle + outerPadDeg;
  const oEnd = Math.max(oStart + 1.5, endAngle - outerPadDeg);
  const iStart = startAngle + innerPadDeg;
  const iEnd = Math.max(iStart + 1.5, endAngle - innerPadDeg);

  const p1 = polarToCartesian(cx, cy, outerR, oStart);
  const p2 = polarToCartesian(cx, cy, outerR, oEnd);
  const p3 = polarToCartesian(cx, cy, innerR, iEnd);
  const p4 = polarToCartesian(cx, cy, innerR, iStart);

  const outerLargeArc = oEnd - oStart > 180 ? '1' : '0';
  const innerLargeArc = iEnd - iStart > 180 ? '1' : '0';

  return [
    `M ${p1.x.toFixed(2)} ${p1.y.toFixed(2)}`,
    `A ${outerR} ${outerR} 0 ${outerLargeArc} 1 ${p2.x.toFixed(2)} ${p2.y.toFixed(2)}`,
    `L ${p3.x.toFixed(2)} ${p3.y.toFixed(2)}`,
    `A ${innerR} ${innerR} 0 ${innerLargeArc} 0 ${p4.x.toFixed(2)} ${p4.y.toFixed(2)}`,
    'Z',
  ].join(' ');
}

export const RevenueOverview: React.FC = () => {
  const { showToast } = useToast();
  const [timeframe, setTimeframe] = useState<TimeframeKey>('Monthly');
  const [showTimeframeMenu, setShowTimeframeMenu] = useState(false);
  const [showRevActions, setShowRevActions] = useState(false);
  const [activeBarIdx, setActiveBarIdx] = useState<number>(6); // Jul default
  const [spotlightAll, setSpotlightAll] = useState(false);

  // Calendar state
  const [monthIdx, setMonthIdx] = useState(1); // January, 2026
  const [selectedDay, setSelectedDay] = useState(11);

  // AI Summary card state
  const [summaryExpanded, setSummaryExpanded] = useState(false);
  const [compactCard, setCompactCard] = useState(false);
  const [promptInput, setPromptInput] = useState('');
  const [customSummary, setCustomSummary] = useState<string | null>(null);

  // Spending card state
  const [spendingPeriod, setSpendingPeriod] = useState<SpendingPeriod>('Last 30 Days');
  const [showSpendingMenu, setShowSpendingMenu] = useState(false);
  const [activeSliceIdx, setActiveSliceIdx] = useState<number>(4); // Internet&Telephone default ($1840 16%)

  // Invoices card state
  const [invoices, setInvoices] = useState<InvoiceRow[]>(INITIAL_INVOICES);
  const [showAllInvoices, setShowAllInvoices] = useState(false);
  const [showAddInvoice, setShowAddInvoice] = useState(false);
  const [newClient, setNewClient] = useState('');
  const [newAmount, setNewAmount] = useState('');

  const revData = REVENUE_BY_TIMEFRAME[timeframe];
  const calData = CALENDAR_MONTHS[monthIdx];
  const spendData = SPENDING_BY_PERIOD[spendingPeriod];

  // Dynamic daily value on calendar tile click
  const dailyRevenue =
    selectedDay === 11 && monthIdx === 1
      ? 1434
      : Math.round(calData.baseRevenue + ((selectedDay * 137) % 520) - 210);

  // Build 35-cell calendar grid (5 rows x 7 cols)
  const calendarCells = Array.from({ length: 35 }, (_, idx) => {
    const dayNum = idx - calData.offset + 1;
    if (dayNum < 1 || dayNum > calData.days) return null;
    return dayNum;
  });

  // Spending ring arc order matching the screenshot visual clock positions:
  // Top-right Lavender (Internet&Telephone), Right Dark (Other), Bottom-left Orange (Activity),
  // Left Green (Meals), Top-left Yellow (Office supplies), Top Sky Blue (Rewards)
  const ringOrder = [4, 5, 0, 1, 2, 3];
  let currentAngle = 2;
  const ringArcs = ringOrder.map((origIdx) => {
    const item = spendData.items[origIdx];
    const sweep = (item.pct / 100) * 360;
    const start = currentAngle;
    const end = currentAngle + sweep;
    currentAngle += sweep;
    return {
      origIdx,
      ...item,
      path: describeParallelDonutArc(92, 92, 74, 57, start, end, 4.9),
      activePath: describeParallelDonutArc(92, 92, 76.5, 56, start, end, 4.9),
    };
  });

  const activeSpendingItem = spendData.items[activeSliceIdx] ?? spendData.items[4];

  // Dynamic Payment Score based on invoice statuses (76 default for initial rows)
  const paidRatio =
    invoices.reduce(
      (acc, inv) => acc + (inv.status === 'Paid' ? 1 : inv.status === 'Pending' ? 0.55 : 0.15),
      0
    ) / Math.max(invoices.length, 1);
  const paymentScore =
    invoices === INITIAL_INVOICES ? 76 : Math.min(99, Math.max(25, Math.round(paidRatio * 100)));
  const totalScoreTicks = 28;
  const litScoreTicks = Math.round((paymentScore / 100) * totalScoreTicks);

  const visibleInvoices = showAllInvoices ? invoices : invoices.slice(0, 3);

  const handleCycleInvoiceStatus = (id: string) => {
    const target = invoices.find((inv) => inv.id === id);
    const nextStatus: InvoiceStatus =
      target?.status === 'Unpaid'
        ? 'Pending'
        : target?.status === 'Pending'
          ? 'Paid'
          : 'Unpaid';
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, status: nextStatus } : inv))
    );
    if (target) {
      showToast({
        title: `Invoice marked ${nextStatus}`,
        description: `${target.client} · $${target.amount.toFixed(2)}`,
        variant: nextStatus === 'Paid' ? 'success' : 'warning',
      });
    }
  };

  const handleAddInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newClient.trim();
    const numeric = parseFloat(newAmount);
    if (!trimmed || Number.isNaN(numeric) || numeric <= 0) return;
    const created: InvoiceRow = {
      id: `inv-${Date.now()}`,
      date: 'Sep 24',
      dueLabel: 'in 3 weeks',
      status: 'Pending',
      client: trimmed,
      amount: numeric,
    };
    setInvoices((prev) => [created, ...prev]);
    setNewClient('');
    setNewAmount('');
    setShowAddInvoice(false);
    showToast({
      title: 'Invoice created',
      description: `${created.client} · $${created.amount.toFixed(2)} (Pending)`,
      variant: 'success',
    });
  };

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = promptInput.trim();
    if (!q) return;
    const lower = q.toLowerCase();
    if (lower.includes('invoice') || lower.includes('unpaid')) {
      const unpaid = invoices.filter((i) => i.status !== 'Paid');
      const unpaidSum = unpaid.reduce((s, i) => s + i.amount, 0);
      setCustomSummary(
        `You currently have ${unpaid.length} open invoices totaling $${unpaidSum.toFixed(2)}. Payment Score stands at ${paymentScore}/100.`
      );
    } else if (lower.includes('spend') || lower.includes('expense') || lower.includes('meal')) {
      setCustomSummary(
        `Top spending over ${spendingPeriod.toLowerCase()} is Activity ($${spendData.items[0].amount.toLocaleString()}) and Meals ($${spendData.items[1].amount.toLocaleString()}), with Internet&Telephone at ${spendData.items[4].pct}%.`
      );
    } else {
      const topBar = revData.bars.reduce((a, b) => (b.totalHeight > a.totalHeight ? b : a));
      setCustomSummary(
        `In ${timeframe.toLowerCase()} view, ${topBar.month} leads with $${topBar.physical.toFixed(2)} Physical and $${topBar.digital.toFixed(2)} Digital product revenue.`
      );
    }
    setSummaryExpanded(true);
    setPromptInput('');
    showToast({
      title: 'AI Summary updated',
      description: 'Generated instant breakdown for your query.',
      variant: 'accent',
    });
  };

  const handleSelectPeakMonth = () => {
    let bestIdx = 0;
    revData.bars.forEach((b, i) => {
      if (b.totalHeight > revData.bars[bestIdx].totalHeight) bestIdx = i;
    });
    setActiveBarIdx(bestIdx);
    setShowRevActions(false);
    showToast({
      title: `Peak month highlighted: ${revData.bars[bestIdx].month}`,
      description: `$${revData.bars[bestIdx].physical.toFixed(2)} physical · $${revData.bars[bestIdx].digital.toFixed(2)} digital`,
      variant: 'info',
    });
  };

  const hatchedTileStyle: React.CSSProperties = {
    backgroundImage:
      'repeating-linear-gradient(-45deg, rgba(16,16,18,0.92) 0 4px, rgba(44,44,48,0.88) 4px 7.5px)',
  };

  const digitalHatchStyle: React.CSSProperties = {
    backgroundImage:
      'repeating-linear-gradient(-45deg, rgba(255,255,255,0.52) 0 1.35px, transparent 1.35px 4.6px)',
  };

  const getSpotlightOpacity = (idx: number) => {
    if (spotlightAll) return 0.92;
    const dist = Math.abs(idx - activeBarIdx);
    if (dist === 0) return 1;
    if (dist === 1) return 0.96;
    if (dist === 2) return 0.82;
    if (dist === 3) return 0.54;
    if (dist === 4) return 0.34;
    if (dist === 5) return 0.22;
    return 0.14;
  };

  return (
    <div className="w-full space-y-3.5">
      {/* TOP ROW: Revenue Bar Chart (9 cols) + January 2026 Calendar & Daily Revenue (3 cols) */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-3.5 items-stretch">
        {/* REVENUE CARD */}
        <div className="xl:col-span-9 liquid-glass rounded-[22px] p-4 sm:p-5 flex flex-col justify-between">
          {/* Header Row: Title + Product Legends + Monthly Dropdown + More Button */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <h2 className="text-[19px] sm:text-[21px] font-medium text-white tracking-tight">
                Revenue
              </h2>

              <div className="flex items-center gap-4 text-[12px] text-white/85">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-b from-[#C7FF88] to-[#7BE86E] shadow-[0_0_8px_rgba(164,250,120,0.45)]" />
                  <span>Physical Product</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-b from-[#55D874] to-[#24A454] shadow-[0_0_8px_rgba(58,200,104,0.4)]" />
                  <span>Digital Product</span>
                </span>
              </div>
            </div>

            {/* Right Controls: Monthly Dropdown Pill + Vertical Ellipsis Orb */}
            <div className="flex items-center gap-2">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowTimeframeMenu((s) => !s);
                    setShowRevActions(false);
                  }}
                  className="liquid-glass-header-pill h-[38px] px-4 rounded-full inline-flex items-center gap-2 text-[12.5px] font-medium text-white/90 hover:text-white cursor-pointer"
                >
                  <span>{timeframe}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-white/65 transition-transform duration-150 ${
                      showTimeframeMenu ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {showTimeframeMenu && (
                  <div className="liquid-glass-popover right-0 mt-1.5 w-36 rounded-2xl py-1.5 text-[12px] z-40">
                    {(['Monthly', 'Quarterly', 'Yearly'] as TimeframeKey[]).map((key) => (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setTimeframe(key);
                          setShowTimeframeMenu(false);
                          showToast({
                            title: `${key} revenue loaded`,
                            description: 'Updated Physical & Digital product breakdown.',
                            variant: 'info',
                          });
                        }}
                        className={`w-full px-3.5 py-1.5 text-left hover:bg-white/10 cursor-pointer ${
                          timeframe === key ? 'text-[#A8F57A] font-semibold' : 'text-white/80'
                        }`}
                      >
                        {key}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="relative">
                <button
                  type="button"
                  aria-label="Revenue chart options"
                  onClick={() => {
                    setShowRevActions((s) => !s);
                    setShowTimeframeMenu(false);
                  }}
                  className="liquid-glass-circle-btn w-[38px] h-[38px] rounded-full flex items-center justify-center text-white/85 hover:text-white cursor-pointer shrink-0"
                >
                  <MoreVertical className="w-4 h-4" />
                </button>

                {showRevActions && (
                  <div className="liquid-glass-popover right-0 mt-1.5 w-44 rounded-2xl py-1.5 text-[12px] z-40">
                    <button
                      type="button"
                      onClick={handleSelectPeakMonth}
                      className="w-full px-3.5 py-1.5 text-left text-white/85 hover:bg-white/10 cursor-pointer"
                    >
                      Highlight Peak Month
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSpotlightAll((s) => !s);
                        setShowRevActions(false);
                      }}
                      className="w-full px-3.5 py-1.5 text-left text-white/85 hover:bg-white/10 cursor-pointer"
                    >
                      {spotlightAll ? 'Enable Focus Fade' : 'Illuminate All Bars'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveBarIdx(6);
                        setSpotlightAll(false);
                        setShowRevActions(false);
                      }}
                      className="w-full px-3.5 py-1.5 text-left text-white/70 hover:bg-white/10 cursor-pointer"
                    >
                      Reset to July
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* 12-Month Dual-Series Spotlight Bar Chart (Jan – Dec) */}
          <div className="mt-2 flex items-stretch gap-3 sm:gap-4">
            {/* Y-Axis Labels */}
            <div className="flex flex-col justify-between pt-[96px] pb-9 text-right text-[11px] text-white/45 tabular-nums select-none shrink-0 w-9">
              <span>1200</span>
              <span>1000</span>
              <span>800</span>
              <span>600</span>
              <span>400</span>
              <span>200</span>
              <span>0</span>
            </div>

            {/* 12 Spotlight Bars */}
            <div className="flex-1 min-w-0 overflow-x-auto pb-1">
              <div className="min-w-[580px] grid grid-cols-12 gap-2 sm:gap-2.5 items-end h-[324px] pt-[96px]">
                {revData.bars.map((bar, idx) => {
                  const isActive = idx === activeBarIdx;
                  const heightPct = Math.max(22, Math.min(100, (bar.totalHeight / 1200) * 100));
                  const digitalPct = Math.max(18, Math.min(82, bar.digitalRatio * 100));
                  const spotOpacity = getSpotlightOpacity(idx);

                  const tooltipAlignClass =
                    idx <= 1
                      ? 'left-0'
                      : idx >= 10
                        ? 'right-0'
                        : 'left-1/2 -translate-x-1/2';

                  return (
                    <button
                      key={bar.month}
                      type="button"
                      onClick={() => setActiveBarIdx(idx)}
                      onMouseEnter={() => setActiveBarIdx(idx)}
                      className="group relative h-full flex flex-col items-center justify-end gap-2.5 cursor-pointer focus:outline-none"
                    >
                      {/* Bar Plot Track */}
                      <div className="relative w-full flex-1 flex items-end">
                        {/* Floating White Callout Tooltip + Glowing Orange Anchor Dot above Active Bar */}
                        {isActive && (
                          <div
                            style={{ bottom: `calc(${heightPct}% + 10px)` }}
                            className={`pointer-events-none absolute z-30 flex flex-col items-center ${tooltipAlignClass}`}
                          >
                            <div className="bg-white text-[#141418] rounded-[14px] px-3.5 py-2.5 shadow-[0_14px_34px_rgba(0,0,0,0.62)] min-w-[112px] text-left">
                              <p className="text-[11.5px] font-semibold text-[#16161A] whitespace-nowrap mb-1.5">
                                {bar.fullMonth}
                              </p>
                              <div className="space-y-1">
                                <div className="flex items-center gap-2 text-[11px] font-medium text-[#2A2A32] tabular-nums">
                                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-b from-[#FFB845] to-[#E6761E] shrink-0" />
                                  <span>${bar.physical.toFixed(2)}</span>
                                </div>
                                <div className="flex items-center gap-2 text-[11px] font-medium text-[#2A2A32] tabular-nums">
                                  <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-b from-[#FFC988] to-[#F39652] shrink-0" />
                                  <span>${bar.digital.toFixed(2)}</span>
                                </div>
                              </div>
                            </div>
                            {/* Glowing Orange Anchor Dot right above the Active Bar */}
                            <span className="mt-2 w-[9px] h-[9px] rounded-full bg-gradient-to-b from-[#FFD47E] to-[#F38C2C] ring-[3px] ring-[#FFA844]/25 shadow-[0_0_10px_rgba(255,168,68,0.75)]" />
                          </div>
                        )}

                        {/* Outer Rounded Bar Capsule */}
                        <div
                          style={{ height: `${heightPct}%` }}
                          className="relative w-full rounded-[13px] overflow-hidden bg-[#151814] transition-all duration-300"
                        >
                          {/* Spotlight-Modulated Luminous Fill Layer (Sunset Orange for Active, Lime-Emerald for Others) */}
                          <div
                            style={{
                              opacity: spotOpacity,
                              background: isActive
                                ? 'linear-gradient(180deg, #FFE27E 0%, #FFA247 46%, #E57429 100%)'
                                : 'linear-gradient(180deg, #CDFF8C 0%, #6CE870 46%, #24B85A 100%)',
                              boxShadow: isActive
                                ? 'inset 0 1.5px 1.5px rgba(255,250,224,0.75), 0 0 22px rgba(255,158,64,0.35)'
                                : 'inset 0 1px 1px rgba(235,255,205,0.45)',
                            }}
                            className="absolute inset-0 rounded-[13px] transition-all duration-300"
                          />

                          {/* Nested Hatched Digital Product Sub-Capsule inside Bottom of Bar */}
                          <div
                            style={{
                              height: `${digitalPct}%`,
                              opacity: isActive ? 0.96 : Math.max(0.14, spotOpacity * 0.9),
                              ...digitalHatchStyle,
                            }}
                            className={`absolute left-[3px] right-[3px] bottom-[3px] rounded-[10px] transition-all duration-300 ${
                              isActive
                                ? 'border border-white/85 bg-[#E6772E]/25'
                                : 'border border-white/65 bg-black/10'
                            }`}
                          />
                        </div>
                      </div>

                      {/* X-Axis Month Label (White Pill on Active Month) */}
                      <span
                        className={`text-[11px] leading-none transition-all duration-200 ${
                          isActive
                            ? 'bg-white text-[#141418] font-semibold rounded-full px-3 py-1.5 shadow-[0_4px_14px_rgba(255,255,255,0.2)]'
                            : 'text-white/45 group-hover:text-white/80 py-1.5'
                        }`}
                      >
                        {bar.month}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* JANUARY 2026 CALENDAR + DAILY REVENUE CARD */}
        <div className="xl:col-span-3 liquid-glass rounded-[22px] p-4 sm:p-5 flex flex-col justify-between">
          <div>
            {/* Month Nav */}
            <div className="flex items-center justify-between gap-2 mb-4">
              <button
                type="button"
                aria-label="Previous month"
                onClick={() =>
                  setMonthIdx((m) => (m - 1 + CALENDAR_MONTHS.length) % CALENDAR_MONTHS.length)
                }
                className="liquid-glass-circle-btn w-[34px] h-[34px] rounded-full flex items-center justify-center text-white/85 hover:text-white cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="text-[14px] font-medium text-white tracking-tight">
                {calData.label}
              </span>
              <button
                type="button"
                aria-label="Next month"
                onClick={() => setMonthIdx((m) => (m + 1) % CALENDAR_MONTHS.length)}
                className="liquid-glass-circle-btn w-[34px] h-[34px] rounded-full flex items-center justify-center text-white/85 hover:text-white cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Weekday Header */}
            <div className="grid grid-cols-7 gap-[7px] text-center mb-2.5">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <span key={`${d}-${i}`} className="text-[10.5px] font-medium text-white/45">
                  {d}
                </span>
              ))}
            </div>

            {/* 5x7 Sculpted Liquid-Glass Keycap Date Tiles */}
            <div className="grid grid-cols-7 gap-[7px]">
              {calendarCells.map((day, idx) => {
                if (day === null) {
                  return (
                    <div
                      key={`empty-${idx}`}
                      style={hatchedTileStyle}
                      className="aspect-square rounded-[10px]"
                    />
                  );
                }
                const isSelected = day === selectedDay;
                return (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setSelectedDay(day)}
                    className={`aspect-square rounded-[10px] flex flex-col items-center justify-center text-[12px] font-medium tabular-nums transition-all duration-150 cursor-pointer relative ${
                      isSelected
                        ? 'calendar-keycap-active text-white font-semibold'
                        : 'calendar-keycap text-[#E8E8EE] hover:text-white'
                    }`}
                  >
                    <span className={isSelected ? '-mt-1' : ''}>{day}</span>
                    {isSelected && (
                      <span className="w-[4.5px] h-[4.5px] rounded-full bg-white shadow-[0_0_5px_rgba(255,255,255,0.85)] absolute bottom-[4.5px]" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Bottom Sculpted Liquid-Glass Summary Capsule */}
          <div className="calendar-summary-pill mt-4 rounded-[20px] px-4 py-3.5 flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-3.5 min-w-0">
              <span className="liquid-glass-circle-btn w-[42px] h-[42px] rounded-full flex items-center justify-center shrink-0">
                {/* Crisp L-axis + 3-bar metallic chart icon matching reference */}
                <svg viewBox="0 0 24 24" className="w-[18px] h-[18px]" aria-hidden="true">
                  <defs>
                    <linearGradient id="rev-cal-bar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F0F2F8" />
                      <stop offset="100%" stopColor="#9499AA" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M5.2 6v12.5h13.6"
                    fill="none"
                    stroke="url(#rev-cal-bar)"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <rect x="8.3" y="11.5" width="2.1" height="4.8" rx="0.8" fill="url(#rev-cal-bar)" />
                  <rect x="11.8" y="7.5" width="2.1" height="8.8" rx="0.8" fill="url(#rev-cal-bar)" />
                  <rect x="15.3" y="9.8" width="2.1" height="6.5" rx="0.8" fill="url(#rev-cal-bar)" />
                </svg>
              </span>
              <div className="flex items-start gap-2 min-w-0">
                <span className="text-[28px] sm:text-[30px] font-medium tracking-[-0.02em] text-white tabular-nums leading-none truncate">
                  ${dailyRevenue.toLocaleString()}
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#3AD68B] tabular-nums shrink-0 mt-0.5">
                  <span className="text-[8px]">▲</span> {calData.delta}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW: 3 Equal Bento Cards — AI Assistant, Spending Donut, Invoices */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5 items-stretch">
        {/* 1. HOW CAN I HELP YOU? (AI Summary Card) */}
        <div className="liquid-glass rounded-[22px] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                {/* Sculpted Blue-Violet Metallic AI Sparkles Icon */}
                <svg viewBox="0 0 24 24" className="w-[20px] h-[20px] shrink-0" aria-hidden="true">
                  <defs>
                    <linearGradient id="ai-help-spark" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#9BC2FF" />
                      <stop offset="55%" stopColor="#729CFF" />
                      <stop offset="100%" stopColor="#5D7AF8" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M10.5 3.5l1.6 4.7 4.7 1.6-4.7 1.6-1.6 4.7-1.6-4.7-4.7-1.6 4.7-1.6 1.6-4.7z"
                    fill="url(#ai-help-spark)"
                  />
                  <path
                    d="M18.2 13.4l.9 2.5 2.5.9-2.5.9-.9 2.5-.9-2.5-2.5-.9 2.5-.9.9-2.5z"
                    fill="url(#ai-help-spark)"
                    opacity="0.85"
                  />
                  <circle cx="17.5" cy="6.2" r="1.2" fill="#BFD7FF" />
                </svg>
                <h3 className="text-[16.5px] font-medium text-white tracking-tight">
                  How can I help you?
                </h3>
              </div>

              <button
                type="button"
                aria-label={compactCard ? 'Expand summary card' : 'Compact summary card'}
                onClick={() => setCompactCard((c) => !c)}
                className="liquid-glass-circle-btn w-[34px] h-[34px] rounded-full flex items-center justify-center text-white/80 hover:text-white cursor-pointer shrink-0"
              >
                {compactCard ? (
                  <Maximize2 className="w-3.5 h-3.5" />
                ) : (
                  <Minimize2 className="w-3.5 h-3.5" />
                )}
              </button>
            </div>

            {/* AI Summary Text */}
            <div className="mt-4">
              <p className="text-[12px] font-semibold text-white/90">AI Summary</p>
              <p className="text-[12px] leading-[1.55] text-white/55 mt-1.5">
                {customSummary ? (
                  <>
                    {customSummary}{' '}
                    <button
                      type="button"
                      onClick={() => {
                        setCustomSummary(null);
                        setSummaryExpanded(false);
                      }}
                      className="text-[#69A2FF] hover:underline font-medium cursor-pointer"
                    >
                      Reset
                    </button>
                  </>
                ) : summaryExpanded ? (
                  <>
                    Your financial activity this period remains stable. Revenue shows expected
                    seasonal variation, spending is balanced across key categories. No unusual
                    patterns detected across recurring invoices or operational accounts.{' '}
                    <button
                      type="button"
                      onClick={() => setSummaryExpanded(false)}
                      className="text-[#69A2FF] hover:underline font-medium cursor-pointer"
                    >
                      Show less
                    </button>
                  </>
                ) : (
                  <>
                    Your financial activity this period remains stable. Revenue shows expected
                    seasonal variation, spending is balanced across key categories. No unusual
                    patterns det...
                    <button
                      type="button"
                      onClick={() => setSummaryExpanded(true)}
                      className="text-[#69A2FF] hover:underline font-medium ml-0.5 cursor-pointer"
                    >
                      Read more
                    </button>
                  </>
                )}
              </p>
            </div>

            {/* 2 Inner Status Metric Cards */}
            {!compactCard && (
              <div className="grid grid-cols-2 gap-2.5 mt-4">
                <div className="liquid-glass-inner rounded-[16px] p-3.5">
                  <p className="text-[11px] text-white/50">Spending Trends</p>
                  <div className="flex items-center gap-2.5 mt-2.5">
                    <span className="text-[24px] font-medium text-white tabular-nums leading-none">
                      7
                    </span>
                    <span className="liquid-glass-pill-amber rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                      Stable
                    </span>
                  </div>
                </div>

                <div className="liquid-glass-inner rounded-[16px] p-3.5">
                  <p className="text-[11px] text-white/50">Customer Payments</p>
                  <div className="flex items-center gap-2.5 mt-2.5">
                    <span className="text-[24px] font-medium text-white tabular-nums leading-none">
                      25
                    </span>
                    <span className="liquid-glass-pill-emerald rounded-full px-2.5 py-0.5 text-[10.5px] font-semibold text-white">
                      Processed
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Ask Me Anything Liquid-Glass Input */}
          <form onSubmit={handleAskSubmit} className="mt-4">
            <div className="liquid-glass-header-pill rounded-full h-[44px] flex items-center pl-4 pr-1.5">
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Ask me anything..."
                aria-label="Ask about revenue, spending, or invoices"
                className="w-full bg-transparent text-[12.5px] text-white placeholder:text-white/40 focus:outline-none pr-2"
              />
              <button
                type="submit"
                aria-label="Send query"
                className="w-[32px] h-[32px] rounded-full flex items-center justify-center text-white/65 hover:text-white hover:bg-white/[0.08] transition-colors cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>

        {/* 2. SPENDING DONUT CARD */}
        <div className="liquid-glass rounded-[22px] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[16.5px] font-medium text-white tracking-tight">Spending</h3>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setShowSpendingMenu((s) => !s)}
                  className="liquid-glass-header-pill inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11.5px] font-medium text-white/85 hover:text-white cursor-pointer"
                >
                  <span>{spendingPeriod}</span>
                  <ChevronDown className="w-3.5 h-3.5 text-white/55" />
                </button>

                {showSpendingMenu && (
                  <div className="liquid-glass-popover right-0 mt-1.5 w-36 rounded-2xl py-1 text-[12px] z-40">
                    {(['Last 30 Days', 'Last 90 Days', 'This Year'] as SpendingPeriod[]).map(
                      (period) => (
                        <button
                          key={period}
                          type="button"
                          onClick={() => {
                            setSpendingPeriod(period);
                            setShowSpendingMenu(false);
                            showToast({
                              title: 'Spending period updated',
                              description: `Showing categories for ${period}.`,
                              variant: 'info',
                            });
                          }}
                          className={`w-full px-3 py-1.5 text-left hover:bg-white/10 cursor-pointer ${
                            spendingPeriod === period
                              ? 'text-[#7AB3FF] font-semibold'
                              : 'text-white/80'
                          }`}
                        >
                          {period}
                        </button>
                      )
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Ring Donut + Legend */}
            <div className="grid grid-cols-1 sm:grid-cols-[176px_1fr] gap-4 items-center my-4">
              {/* Segmented Rounded Ring Donut */}
              <div className="relative w-[176px] h-[176px] mx-auto">
                {/* Floating Active Slice Callout Pill */}
                <div className="liquid-glass-popover -top-2.5 right-0 px-2.5 py-1 rounded-xl text-[10px] leading-tight z-20 pointer-events-none">
                  <div className="flex items-center gap-1.5 font-semibold text-white tabular-nums">
                    <span
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: activeSpendingItem.color }}
                    />
                    <span>${activeSpendingItem.amount}</span>
                  </div>
                  <p className="text-white/55 pl-3 tabular-nums">({activeSpendingItem.pct}%)</p>
                </div>

                <svg viewBox="0 0 184 184" className="w-full h-full overflow-visible">
                  {ringArcs.map((arc) => {
                    const isFocused = arc.origIdx === activeSliceIdx;
                    const isOther = arc.name === 'Other';
                    return (
                      <g
                        key={arc.name}
                        className="cursor-pointer"
                        onMouseEnter={() => setActiveSliceIdx(arc.origIdx)}
                        onClick={() => setActiveSliceIdx(arc.origIdx)}
                      >
                        <path
                          d={isFocused ? arc.activePath : arc.path}
                          fill={arc.color}
                          stroke={isOther ? '#3A3A44' : arc.color}
                          strokeWidth={isOther ? 4.5 : 5}
                          strokeLinejoin="round"
                          className="transition-all duration-200"
                          opacity={isFocused ? 1 : 0.92}
                        />
                        {isOther && (
                          <path
                            d={isFocused ? arc.activePath : arc.path}
                            fill="#222228"
                            stroke="#222228"
                            strokeWidth="2.5"
                            strokeLinejoin="round"
                            className="pointer-events-none transition-all duration-200"
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>

                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-[22px] font-semibold text-white tabular-nums leading-none">
                    {spendData.total}
                  </span>
                  <span className="text-[11px] text-white/45 mt-1">Total</span>
                </div>
              </div>

              {/* Category Legend */}
              <div className="space-y-2.5">
                {spendData.items.map((item, idx) => {
                  const isFocused = idx === activeSliceIdx;
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onMouseEnter={() => setActiveSliceIdx(idx)}
                      onClick={() => setActiveSliceIdx(idx)}
                      className={`w-full flex items-center gap-2.5 text-left text-[11.5px] transition-colors cursor-pointer ${
                        isFocused ? 'text-white font-medium' : 'text-white/55 hover:text-white/85'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: item.color }}
                      />
                      <span className="truncate">{item.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Bottom Recessed Info Callout with Sculpted Metallic Icon */}
          <div className="rounded-[14px] bg-white/[0.03] border border-white/[0.07] px-3 py-2.5 flex items-start gap-2.5">
            <MetallicAiNoteIcon className="w-[18px] h-[18px] mt-0.5" />
            <p className="text-[11px] leading-[1.45] text-white/60">
              Most expenses come from Activity and Meals, while Internet&amp;Telephone shows a
              slight increase.
            </p>
          </div>
        </div>

        {/* 3. INVOICES CARD */}
        <div className="liquid-glass rounded-[22px] p-5 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-[16.5px] font-medium text-white tracking-tight">Invoices</h3>
              <button
                type="button"
                aria-label="Add invoice"
                onClick={() => setShowAddInvoice((s) => !s)}
                className="liquid-glass-circle-btn w-[34px] h-[34px] rounded-full flex items-center justify-center text-white/85 hover:text-white cursor-pointer"
              >
                {showAddInvoice ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </button>
            </div>

            {/* Inline Quick Add Invoice Drawer */}
            {showAddInvoice && (
              <form
                onSubmit={handleAddInvoice}
                className="mt-3 rounded-[14px] bg-white/[0.04] border border-white/[0.08] p-2.5 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={newClient}
                  onChange={(e) => setNewClient(e.target.value)}
                  placeholder="Client name"
                  className="flex-1 min-w-0 bg-transparent text-[11.5px] text-white placeholder:text-white/40 px-2 py-1 focus:outline-none"
                />
                <input
                  type="number"
                  min="1"
                  step="0.01"
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  placeholder="$0.00"
                  className="w-20 bg-white/[0.05] rounded-lg text-[11.5px] text-white placeholder:text-white/40 px-2 py-1 focus:outline-none tabular-nums"
                />
                <button
                  type="submit"
                  className="px-2.5 py-1 rounded-lg bg-white text-[#121216] text-[11px] font-semibold hover:brightness-95 cursor-pointer"
                >
                  Add
                </button>
              </form>
            )}

            {/* Payment Score Micro-Bar Capsule */}
            <div className="mt-4 rounded-full bg-white/[0.04] border border-white/[0.07] px-3.5 py-2 flex items-center justify-between gap-3">
              <span className="text-[11px] text-white/55 whitespace-nowrap">Payment Score</span>
              <div className="flex-1 flex items-center justify-between gap-[2px] max-w-[164px]">
                {Array.from({ length: totalScoreTicks }, (_, i) => (
                  <span
                    key={i}
                    className={`h-[14px] w-[2.5px] rounded-full transition-colors ${
                      i < litScoreTicks
                        ? 'bg-gradient-to-b from-[#F4D35E] to-[#C89B2B]'
                        : 'bg-white/[0.12]'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[12.5px] font-semibold text-white tabular-nums">
                {paymentScore}
              </span>
            </div>

            {/* Invoices Rows */}
            <div className="mt-4 space-y-3.5">
              {visibleInvoices.map((inv) => {
                const dotColor =
                  inv.status === 'Paid'
                    ? 'bg-[#3AD68B]'
                    : inv.status === 'Pending'
                      ? 'bg-[#F59E0B]'
                      : 'bg-[#F04438]';

                return (
                  <div
                    key={inv.id}
                    className="grid grid-cols-[62px_84px_1fr_auto] items-center gap-2 text-[12px]"
                  >
                    <div className="leading-tight">
                      <p className="font-medium text-white/90">{inv.date}</p>
                      <p className="text-[10.5px] text-white/40 mt-0.5">{inv.dueLabel}</p>
                    </div>

                    <button
                      type="button"
                      title="Click to cycle status"
                      onClick={() => handleCycleInvoiceStatus(inv.id)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.07] hover:bg-white/[0.09] text-[10.5px] text-white/80 w-fit cursor-pointer transition-colors"
                    >
                      <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                      <span>{inv.status}</span>
                    </button>

                    <span className="text-white/80 truncate">{inv.client}</span>

                    <span className="text-white font-medium tabular-nums text-right">
                      ${inv.amount.toFixed(2)}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer Link */}
          <div className="mt-5 pt-2">
            <button
              type="button"
              onClick={() => setShowAllInvoices((s) => !s)}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium text-white/85 hover:text-white transition-colors cursor-pointer group"
            >
              <span>{showAllInvoices ? 'Show fewer invoices' : 'View all invoices'}</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-white/65 group-hover:translate-x-[1px] group-hover:-translate-y-[1px] transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
