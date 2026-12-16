import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MoreHorizontal, Check, Trash2 } from 'lucide-react';
import { ScheduledWorkout, UserProfile } from '../data/fitnessData';

interface RightPanelProps {
  profile: UserProfile;
  scheduled: ScheduledWorkout[];
  selectedDate: number | null;
  onSelectDate: (day: number | null) => void;
  onOpenBodyModal: () => void;
  onOpenScheduleModal: () => void;
  onToggleWorkoutComplete: (id: string) => void;
  onDeleteWorkout: (id: string) => void;
  searchQuery?: string;
  hideCalendar?: boolean;
  hideScheduled?: boolean;
}

const MONTHS = [
  { name: 'November 2026', days: 30, startOffset: 0 },
  { name: 'December 2026', days: 31, startOffset: 0 },
  { name: 'January 2027', days: 31, startOffset: 5 },
  { name: 'February 2027', days: 28, startOffset: 1 },
];

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const RightPanel: React.FC<RightPanelProps> = ({
  profile,
  scheduled,
  selectedDate,
  onSelectDate,
  onOpenBodyModal,
  onOpenScheduleModal,
  onToggleWorkoutComplete,
  onDeleteWorkout,
  searchQuery = '',
  hideCalendar = false,
  hideScheduled = false,
}) => {
  const [monthIndex, setMonthIndex] = useState(1); // December 2026 default
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const currentMonth = MONTHS[monthIndex];
  const isDefaultDecember = monthIndex === 1;

  // Build calendar cells for current month
  const cells: (number | null)[] = [];
  for (let i = 0; i < currentMonth.startOffset; i++) {
    cells.push(null);
  }
  for (let d = 1; d <= currentMonth.days; d++) {
    cells.push(d);
  }
  while (cells.length % 7 !== 0) {
    cells.push(null);
  }

  const weeks: (number | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }

  const q = searchQuery.trim().toLowerCase();
  const filteredScheduled = q
    ? scheduled.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.dateRange.toLowerCase().includes(q)
      )
    : scheduled;

  const visibleScheduled = filteredScheduled.length > 0 ? filteredScheduled : scheduled;

  return (
    <aside className="flex flex-col gap-4 w-full">
      {/* 1. BODY STATS BAR (Weight / Height / Age) */}
      <button
        type="button"
        onClick={onOpenBodyModal}
        title="Click to update body measurements"
        className="liquid-glass w-full rounded-[18px] py-3 px-2 bg-white dark:bg-transparent transition-colors grid grid-cols-3 divide-x divide-neutral-200 dark:divide-white/25 text-center cursor-pointer"
      >
        <div className="px-2">
          <p className="text-[17px] font-semibold text-neutral-900 dark:text-white tabular-nums leading-tight">
            {profile.weightKg}kg
          </p>
          <p className="text-[11px] text-neutral-500 dark:text-[#A3A3A3] mt-1">Weight</p>
        </div>
        <div className="px-2">
          <p className="text-[17px] font-semibold text-neutral-900 dark:text-white tabular-nums leading-tight">
            {profile.heightCm}cm
          </p>
          <p className="text-[11px] text-neutral-500 dark:text-[#A3A3A3] mt-1">Height</p>
        </div>
        <div className="px-2">
          <p className="text-[17px] font-semibold text-neutral-900 dark:text-white tabular-nums leading-tight">
            {profile.ageYrs}yrs
          </p>
          <p className="text-[11px] text-neutral-500 dark:text-[#A3A3A3] mt-1">Age</p>
        </div>
      </button>

      {/* 2. CALENDAR CARD (December 2026) */}
      {!hideCalendar && (
        <div className="liquid-glass rounded-[20px] p-4 bg-white dark:bg-transparent">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[15px] font-semibold text-neutral-900 dark:text-white">
            {currentMonth.name}
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Previous month"
              disabled={monthIndex === 0}
              onClick={() => setMonthIndex((m) => Math.max(0, m - 1))}
              className="w-6 h-6 rounded-full border border-neutral-300 dark:border-white/75 flex items-center justify-center text-neutral-700 dark:text-white hover:bg-neutral-100 dark:hover:bg-white/10 disabled:opacity-35 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              aria-label="Next month"
              disabled={monthIndex === MONTHS.length - 1}
              onClick={() => setMonthIndex((m) => Math.min(MONTHS.length - 1, m + 1))}
              className="w-6 h-6 rounded-full border border-neutral-300 dark:border-white/75 flex items-center justify-center text-neutral-700 dark:text-white hover:bg-neutral-100 dark:hover:bg-white/10 disabled:opacity-35 transition-colors cursor-pointer"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Weekday Headers */}
        <div className="grid grid-cols-7 text-center mb-2">
          {WEEKDAYS.map((wd) => (
            <span
              key={wd}
              className="text-[11.5px] font-medium text-neutral-500 dark:text-[#D4D4D4] py-1"
            >
              {wd}
            </span>
          ))}
        </div>

        {/* Calendar Rows */}
        <div className="space-y-1.5">
          {weeks.map((week, wIdx) => (
            <div key={wIdx} className="grid grid-cols-7 items-center text-center relative">
              {week.map((day, dIdx) => {
                if (day === null) {
                  return <div key={`empty-${wIdx}-${dIdx}`} className="h-[30px]" />;
                }

                // Exact visual highlights for December 2026 matching the screenshot
                const isRangeStart = isDefaultDecember && day === 17;
                const isRangeEnd = isDefaultDecember && day === 21;
                const isRangeMiddle = isDefaultDecember && day >= 18 && day <= 20;
                const isOrangeDay = isDefaultDecember && day === 23;
                const isPinkDay = isDefaultDecember && day === 25;
                const isSelected = selectedDate === day;

                return (
                  <div
                    key={day}
                    className={`relative h-[30px] flex items-center justify-center ${
                      isRangeMiddle
                        ? 'bg-[#7CC93E]/18 dark:bg-[#7A9468]/24 border-y border-white/[0.07]'
                        : isRangeStart
                          ? 'bg-gradient-to-r from-transparent via-[#7CC93E]/18 to-[#7CC93E]/18 dark:via-[#7A9468]/24 dark:to-[#7A9468]/24'
                          : isRangeEnd
                            ? 'bg-gradient-to-l from-transparent via-[#7CC93E]/18 to-[#7CC93E]/18 dark:via-[#7A9468]/24 dark:to-[#7A9468]/24'
                            : ''
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectDate(isSelected ? null : day)}
                      className={`relative z-10 w-[28px] h-[28px] rounded-full text-[12px] font-medium tabular-nums flex items-center justify-center transition-all cursor-pointer ${
                        isRangeStart || isRangeEnd
                          ? 'liquid-glass-orb-green text-white font-semibold'
                          : isOrangeDay
                            ? 'liquid-glass-orb-amber text-white font-semibold'
                            : isPinkDay
                              ? 'liquid-glass-orb-pink text-white font-semibold'
                              : isSelected
                                ? 'liquid-glass-orb-neutral text-white font-semibold'
                                : 'text-neutral-700 dark:text-[#E5E5E5] hover:bg-neutral-100 dark:hover:bg-white/10'
                      }`}
                    >
                      {day}
                    </button>
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Selected Date Helper Bar */}
        {selectedDate !== null && (
          <div className="mt-3 pt-2.5 border-t border-neutral-200 dark:border-white/10 flex items-center justify-between text-[11px]">
            <span className="text-neutral-600 dark:text-[#BDBDBD] tabular-nums">
              {selectedDate} {currentMonth.name}:{' '}
              <strong className="text-neutral-900 dark:text-white font-medium">
                {isDefaultDecember && selectedDate >= 17 && selectedDate <= 21
                  ? 'Active Cardio Block'
                  : isDefaultDecember && selectedDate === 23
                    ? 'Resistance Run Day'
                    : isDefaultDecember && selectedDate === 25
                      ? 'Body Weight Workshop'
                      : 'Open Training Day'}
              </strong>
            </span>
            <button
              type="button"
              onClick={() => onSelectDate(null)}
              className="text-[#E88B53] hover:underline cursor-pointer"
            >
              Clear
            </button>
          </div>
        )}
        </div>
      )}

      {/* 3. SCHEDULED WORKOUTS */}
      {!hideScheduled && (
        <section aria-labelledby="scheduled-heading" className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="w-[2.5px] h-[20px] rounded-full bg-[#E88B53]"
            />
            <h2
              id="scheduled-heading"
              className="text-[17px] font-semibold tracking-tight text-neutral-900 dark:text-white"
            >
              Scheduled
            </h2>
          </div>
          <button
            type="button"
            onClick={onOpenScheduleModal}
            className="text-[11.5px] font-medium text-neutral-500 dark:text-[#CFCFCF] hover:text-neutral-900 dark:hover:text-white transition-colors cursor-pointer"
          >
            view all
          </button>
        </div>

        <div className="space-y-3">
          {visibleScheduled.slice(0, 3).map((item) => {
            const isMenuOpen = openMenuId === item.id;
            return (
              <div
                key={item.id}
                className={`liquid-glass rounded-[18px] p-2.5 transition-all duration-150 bg-white dark:bg-transparent flex items-center gap-3 ${
                  item.completed ? 'opacity-65' : ''
                }`}
              >
                {/* Square Thumbnail */}
                <div className="w-[54px] h-[54px] rounded-[12px] overflow-hidden shrink-0 bg-neutral-200 dark:bg-neutral-800">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${item.imageClass ?? ''}`}
                  />
                </div>

                {/* Middle Info */}
                <div className="min-w-0 flex-1">
                  <span className="liquid-glass-tag inline-block rounded-full text-neutral-700 dark:text-[#ECECEC] text-[9.5px] font-medium px-2.5 py-[2.5px] leading-tight">
                    {item.category}
                  </span>
                  <h3
                    className={`text-[13px] font-semibold text-neutral-900 dark:text-white leading-tight mt-1 truncate ${
                      item.completed ? 'line-through' : ''
                    }`}
                  >
                    {item.title}
                  </h3>
                  <p className="text-[10.5px] text-neutral-500 dark:text-[#A0A0A0] mt-0.5 truncate">
                    {item.subtitle}
                  </p>
                </div>

                {/* Right Dots & Date */}
                <div className="flex flex-col items-end justify-between self-stretch py-0.5 shrink-0">
                  <button
                    type="button"
                    aria-label={`Options for ${item.title}`}
                    onClick={() => setOpenMenuId(isMenuOpen ? null : item.id)}
                    className="p-1 -mr-1 rounded-md text-neutral-500 dark:text-white/75 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                  <span className="text-[10.5px] text-neutral-500 dark:text-[#B8B8B8] tabular-nums whitespace-nowrap">
                    {item.dateRange}
                  </span>
                </div>

                {/* Context Popover */}
                {isMenuOpen && (
                  <div className="liquid-glass-popover right-3 top-9 z-30 w-40 rounded-xl py-1 text-[12px]">
                    <button
                      type="button"
                      onClick={() => {
                        onToggleWorkoutComplete(item.id);
                        setOpenMenuId(null);
                      }}
                      className="w-full px-3 py-1.5 text-left flex items-center gap-2 text-neutral-700 dark:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5 text-[#7CC93E]" />
                      {item.completed ? 'Mark Pending' : 'Mark Complete'}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteWorkout(item.id);
                        setOpenMenuId(null);
                      }}
                      className="w-full px-3 py-1.5 text-left flex items-center gap-2 text-rose-500 hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
      )}
    </aside>
  );
};
