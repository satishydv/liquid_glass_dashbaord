import React, { useState } from 'react';
import { Check, ChevronDown, Moon, Heart, Plus, RotateCcw, Trash2 } from 'lucide-react';
import {
  DietPlanItem,
  ScheduledWorkout,
  UserProfile,
  WEEKLY_ANALYTICS,
} from '../data/fitnessData';
import { useToast } from './ToastContext';
import { PaymentPixelCard } from './PaymentPixelCard';
import { ChatActionStack } from './ChatActionStack';
import { AnalyticsProgressSummary } from './AnalyticsProgressSummary';
import { BauhausFolderCard } from './BauhausFolderCard';
import { PasswordChangedCard } from './PasswordChangedCard';

interface AnalyticsRow {
  day: string;
  calories: number;
  steps: number;
  sleep: number;
  hr: number;
  enabled: boolean;
}

export type NavTab = 'dashboard' | 'analytics' | 'schedule' | 'nutrition' | 'community' | 'settings';

interface SecondaryViewsProps {
  tab: Exclude<NavTab, 'dashboard' | 'community'>;
  profile: UserProfile;
  dietPlans: DietPlanItem[];
  activeDayId: string;
  scheduled: ScheduledWorkout[];
  onSelectDay: (id: string) => void;
  onToggleMeal: (planId: string, idx: number) => void;
  onToggleWorkoutComplete: (id: string) => void;
  onOpenScheduleModal: () => void;
  onOpenBodyModal: () => void;
  onResetAll: () => void;
  onBackToAccount?: () => void;
}

export const SecondaryViews: React.FC<SecondaryViewsProps> = ({
  tab,
  profile,
  dietPlans,
  activeDayId,
  scheduled,
  onSelectDay,
  onToggleMeal,
  onToggleWorkoutComplete,
  onOpenScheduleModal,
  onOpenBodyModal,
  onResetAll,
  onBackToAccount,
}) => {
  const { showToast } = useToast();
  const [analyticsRows, setAnalyticsRows] = useState<AnalyticsRow[]>(() =>
    WEEKLY_ANALYTICS.map((row) => ({ ...row, enabled: true }))
  );
  const [editingDay, setEditingDay] = useState<string | null>(null);
  const [draftRow, setDraftRow] = useState<{
    calories: string;
    steps: string;
    hr: string;
    sleep: string;
  } | null>(null);
  const [showNewMenu, setShowNewMenu] = useState(false);

  if (tab === 'analytics') {
    const activeRows = analyticsRows.filter((r) => r.enabled);

    const handleDeleteRow = (day: string) => {
      setAnalyticsRows((prev) => prev.filter((r) => r.day !== day));
      if (editingDay === day) {
        setEditingDay(null);
        setDraftRow(null);
      }
      showToast({
        title: `${day} record deleted`,
        description: 'Removed from Weekly Performance Analytics.',
        variant: 'warning',
      });
    };

    const handleStartEdit = (row: AnalyticsRow) => {
      if (editingDay === row.day && draftRow) {
        const nextCal = Math.max(100, parseInt(draftRow.calories, 10) || row.calories);
        const nextSteps = Math.max(100, parseInt(draftRow.steps, 10) || row.steps);
        const nextHr = Math.max(40, parseInt(draftRow.hr, 10) || row.hr);
        const nextSleep = Math.max(1, parseFloat(draftRow.sleep) || row.sleep);
        setAnalyticsRows((prev) =>
          prev.map((r) =>
            r.day === row.day
              ? { ...r, calories: nextCal, steps: nextSteps, hr: nextHr, sleep: nextSleep }
              : r
          )
        );
        setEditingDay(null);
        setDraftRow(null);
        showToast({
          title: `${row.day} metrics saved`,
          description: `${nextCal} kcal · ${nextSteps.toLocaleString()} steps`,
          variant: 'success',
        });
        return;
      }

      setEditingDay(row.day);
      setDraftRow({
        calories: String(row.calories),
        steps: String(row.steps),
        hr: String(row.hr),
        sleep: String(row.sleep),
      });
    };

    const handleToggleRow = (day: string) => {
      const target = analyticsRows.find((r) => r.day === day);
      const nextEnabled = target ? !target.enabled : true;
      setAnalyticsRows((prev) =>
        prev.map((r) => (r.day === day ? { ...r, enabled: nextEnabled } : r))
      );
      showToast({
        title: nextEnabled ? `${day} tracking enabled` : `${day} tracking paused`,
        description: nextEnabled
          ? 'Included in rolling weekly chart averages.'
          : 'Muted from active weekly calculations.',
        variant: nextEnabled ? 'success' : 'info',
      });
    };

    const handleRestoreRows = () => {
      setAnalyticsRows(WEEKLY_ANALYTICS.map((row) => ({ ...row, enabled: true })));
      setEditingDay(null);
      setDraftRow(null);
      showToast({
        title: 'Analytics records restored',
        description: 'All 7 days restored to default readings.',
        variant: 'info',
      });
    };

    return (
      <div className="space-y-4">
        {/* Top Upload Card + Overall Progress Summary 4-KPI Specular Liquid Glass Cards */}
        <AnalyticsProgressSummary />

        {/* Summary Table with Liquid-Glass Action Controls */}
        <div className="liquid-glass rounded-[20px] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between gap-3">
            <h3 className="text-[14px] font-semibold text-white">
              Recovery &amp; Vitals Breakdown
            </h3>
            <div className="flex items-center gap-3">
              {analyticsRows.length < WEEKLY_ANALYTICS.length && (
                <button
                  type="button"
                  onClick={handleRestoreRows}
                  className="liquid-glass-edit-btn h-[28px] px-3 rounded-full inline-flex items-center gap-1.5 text-[11px] font-medium text-white/90 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Restore Days
                </button>
              )}
              <span className="text-[11px] text-white/45 tabular-nums">
                {activeRows.length} of {analyticsRows.length} active
              </span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-white/10 text-[#A3A3A3]">
                  <th className="py-3 px-5 font-medium">Day</th>
                  <th className="py-3 px-4 font-medium">Calories</th>
                  <th className="py-3 px-4 font-medium">Steps</th>
                  <th className="py-3 px-4 font-medium">Heart Rate</th>
                  <th className="py-3 px-4 font-medium">Sleep</th>
                  <th className="py-3 px-5 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.07] tabular-nums">
                {analyticsRows.map((row) => {
                  const isEditing = editingDay === row.day && draftRow !== null;
                  return (
                    <tr
                      key={row.day}
                      className={`hover:bg-white/[0.03] transition-opacity ${
                        row.enabled ? 'opacity-100' : 'opacity-55'
                      }`}
                    >
                      <td className="py-3.5 px-5 font-medium text-white whitespace-nowrap">
                        {row.day}
                      </td>
                      <td className="py-3.5 px-4 text-[#E88B53] font-medium whitespace-nowrap">
                        {isEditing ? (
                          <input
                            type="number"
                            value={draftRow.calories}
                            onChange={(e) =>
                              setDraftRow((d) => (d ? { ...d, calories: e.target.value } : d))
                            }
                            aria-label={`${row.day} calories`}
                            className="w-20 rounded-lg bg-white/[0.08] border border-white/15 px-2 py-1 text-[12px] text-white focus:outline-none focus:border-[#E88B53]"
                          />
                        ) : (
                          `${row.calories} kcal`
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-[#7CC93E] font-medium whitespace-nowrap">
                        {isEditing ? (
                          <input
                            type="number"
                            value={draftRow.steps}
                            onChange={(e) =>
                              setDraftRow((d) => (d ? { ...d, steps: e.target.value } : d))
                            }
                            aria-label={`${row.day} steps`}
                            className="w-24 rounded-lg bg-white/[0.08] border border-white/15 px-2 py-1 text-[12px] text-white focus:outline-none focus:border-[#7CC93E]"
                          />
                        ) : (
                          row.steps.toLocaleString()
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-[#C55484] whitespace-nowrap">
                        {isEditing ? (
                          <input
                            type="number"
                            value={draftRow.hr}
                            onChange={(e) =>
                              setDraftRow((d) => (d ? { ...d, hr: e.target.value } : d))
                            }
                            aria-label={`${row.day} heart rate`}
                            className="w-16 rounded-lg bg-white/[0.08] border border-white/15 px-2 py-1 text-[12px] text-white focus:outline-none focus:border-[#C55484]"
                          />
                        ) : (
                          <span className="inline-flex items-center gap-1.5">
                            <Heart className="w-3.5 h-3.5" /> {row.hr} bpm
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 text-[#6B8FD4] whitespace-nowrap">
                        {isEditing ? (
                          <input
                            type="number"
                            step="0.1"
                            value={draftRow.sleep}
                            onChange={(e) =>
                              setDraftRow((d) => (d ? { ...d, sleep: e.target.value } : d))
                            }
                            aria-label={`${row.day} sleep hours`}
                            className="w-16 rounded-lg bg-white/[0.08] border border-white/15 px-2 py-1 text-[12px] text-white focus:outline-none focus:border-[#6B8FD4]"
                          />
                        ) : (
                          <span className="inline-flex items-center gap-1.5">
                            <Moon className="w-3.5 h-3.5" /> {row.sleep} hrs
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-5 whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2.5">
                          {/* Crimson Liquid-Glass Delete Orb */}
                          <button
                            type="button"
                            aria-label={`Delete ${row.day} entry`}
                            title="Delete entry"
                            onClick={() => handleDeleteRow(row.day)}
                            className="liquid-glass-orb-red w-[32px] h-[32px] rounded-full flex items-center justify-center text-white active:scale-95 cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-[14px] h-[14px] stroke-[2]" />
                          </button>

                          {/* Sculpted Dark Liquid-Glass Edit / Save Pill */}
                          <button
                            type="button"
                            onClick={() => handleStartEdit(row)}
                            className={`${
                              isEditing ? 'liquid-glass-pill-blue' : 'liquid-glass-edit-btn'
                            } h-[32px] min-w-[64px] px-4 rounded-full inline-flex items-center justify-center text-[12px] font-medium text-white active:scale-95 cursor-pointer shrink-0`}
                          >
                            {isEditing ? 'Save' : 'Edit'}
                          </button>

                          {/* Emerald Liquid-Glass Toggle Switch */}
                          <button
                            type="button"
                            role="switch"
                            aria-checked={row.enabled}
                            aria-label={`Toggle ${row.day} tracking`}
                            onClick={() => handleToggleRow(row.day)}
                            className={`${
                              row.enabled ? 'liquid-glass-toggle-on' : 'liquid-glass-toggle-off'
                            } w-[46px] h-[26px] rounded-full p-[3px] flex items-center transition-all duration-200 cursor-pointer shrink-0`}
                          >
                            <span
                              className={`w-[20px] h-[20px] rounded-full bg-white shadow-[0_2px_6px_rgba(0,0,0,0.38)] transition-transform duration-200 ${
                                row.enabled ? 'translate-x-[20px]' : 'translate-x-0'
                              }`}
                            />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'schedule') {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-[2.5px] h-6 rounded-full bg-[#E88B53]" />
            <h2 className="text-[19px] font-semibold text-neutral-900 dark:text-white">
              Training Schedule &amp; Workshops
            </h2>
          </div>
          <div className="relative">
            <div className="liquid-glass-violet-split inline-flex items-stretch h-[42px] rounded-[15px] text-white">
              <button
                type="button"
                onClick={() => {
                  setShowNewMenu(false);
                  onOpenScheduleModal();
                }}
                className="relative z-10 inline-flex items-center gap-2.5 pl-3.5 pr-3.5 hover:bg-white/[0.08] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <span className="w-[21px] h-[21px] rounded-[7px] bg-[#CEC2FF]/90 flex items-center justify-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.65)] shrink-0">
                  <Plus className="w-[14px] h-[14px] text-[#5D22EC] stroke-[2.6]" />
                </span>
                <span className="text-[14.5px] font-medium tracking-[-0.01em] text-white">
                  New
                </span>
              </button>

              <span
                aria-hidden="true"
                className="relative z-10 w-[1px] my-1.5 bg-white/22 shrink-0"
              />

              <button
                type="button"
                aria-label="More schedule creation options"
                aria-expanded={showNewMenu}
                onClick={() => setShowNewMenu((s) => !s)}
                className="relative z-10 px-3 flex items-center justify-center hover:bg-white/[0.08] active:scale-[0.96] transition-all cursor-pointer shrink-0"
              >
                <ChevronDown
                  className={`w-4 h-4 text-[#DFD5FF] stroke-[2.2] transition-transform duration-150 ${
                    showNewMenu ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>

            {showNewMenu && (
              <div className="liquid-glass-popover right-0 mt-2 w-48 rounded-2xl py-1.5 text-[12.5px] z-40">
                <button
                  type="button"
                  onClick={() => {
                    setShowNewMenu(false);
                    onOpenScheduleModal();
                  }}
                  className="w-full px-3.5 py-2 text-left text-white/90 hover:bg-white/10 cursor-pointer flex items-center gap-2"
                >
                  <Plus className="w-3.5 h-3.5 text-[#B89EFF]" />
                  <span>Add Workout Session</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewMenu(false);
                    const nextPending = scheduled.find((s) => !s.completed);
                    if (nextPending) {
                      onToggleWorkoutComplete(nextPending.id);
                    } else {
                      onOpenScheduleModal();
                    }
                  }}
                  className="w-full px-3.5 py-2 text-left text-white/85 hover:bg-white/10 cursor-pointer flex items-center gap-2"
                >
                  <Check className="w-3.5 h-3.5 text-[#7CC93E]" />
                  <span>
                    {scheduled.some((s) => !s.completed)
                      ? 'Check In Next Session'
                      : 'Manage Sessions'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {scheduled.map((item) => (
            <div
              key={item.id}
              className="rounded-[20px] p-4 border bg-white dark:bg-[#171717] border-neutral-200 dark:border-white/[0.14] flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover ${item.imageClass ?? ''}`}
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] text-neutral-500 dark:text-[#A3A3A3]">
                    {item.category} · {item.dateRange} · {item.duration}
                  </span>
                  <h3 className="text-[15px] font-semibold text-neutral-900 dark:text-white truncate mt-0.5">
                    {item.title}
                  </h3>
                  <p className="text-[12px] text-neutral-500 dark:text-[#A3A3A3] truncate">
                    {item.subtitle} — {item.instructor}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onToggleWorkoutComplete(item.id)}
                className={`px-3.5 py-2 rounded-xl text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  item.completed
                    ? 'bg-[#7CC93E]/20 text-[#7CC93E]'
                    : 'bg-neutral-100 dark:bg-[#262626] text-neutral-800 dark:text-white hover:bg-[#E88B53] hover:text-white transition-colors'
                }`}
              >
                {item.completed ? 'Completed' : 'Check In'}
              </button>
            </div>
          ))}
        </div>

        {/* Session Payment & Message Bubble Showcase */}
        <div className="pt-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-[2.5px] h-6 rounded-full bg-[#E88B53]" />
            <h2 className="text-[19px] font-semibold text-neutral-900 dark:text-white">
              Session Payment
            </h2>
          </div>
          <div className="flex flex-col lg:flex-row items-start gap-6">
            <PaymentPixelCard />

            <div className="flex-1 min-w-0 w-full space-y-5">
              <div className="flex flex-wrap items-start gap-5">
                <button
                  type="button"
                  onClick={() =>
                    showToast({
                      title: 'Message copied',
                      description: 'Did you get the tickets for tonight?',
                      variant: 'info',
                    })
                  }
                  className="liquid-glass-purple-bubble w-full max-w-[318px] rounded-[34px] px-7 pt-5 pb-10 text-left cursor-pointer"
                >
                  <p className="relative z-10 text-[20px] font-normal leading-[1.36] tracking-[-0.015em] text-white/95">
                    Did you get the tickets
                    <br />
                    for tonight?
                  </p>
                </button>

                <BauhausFolderCard />
              </div>

              <div className="flex flex-wrap items-start gap-5">
                <ChatActionStack />
                <PasswordChangedCard
                  onBackToAccount={() => {
                    if (onBackToAccount) {
                      onBackToAccount();
                    } else {
                      showToast({
                        title: 'Returned to My Account',
                        description: 'Your account security settings are up to date.',
                        variant: 'success',
                      });
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (tab === 'nutrition') {
    const activePlan = dietPlans.find((p) => p.id === activeDayId) ?? dietPlans[1];
    return (
      <div className="space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="w-[2.5px] h-6 rounded-full bg-[#E88B53]" />
          <h2 className="text-[19px] font-semibold text-neutral-900 dark:text-white">
            Nutrition &amp; Diet Plan Tracker
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dietPlans.map((plan) => {
            const active = plan.id === activePlan.id;
            return (
              <button
                key={plan.id}
                type="button"
                onClick={() => onSelectDay(plan.id)}
                className={`text-left rounded-[20px] p-4 border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                  active
                    ? 'bg-[#FFF3E6] dark:bg-[#32200D] border-[#E88B53] dark:border-[#8C5A28]'
                    : 'bg-white dark:bg-[#202020] border-neutral-200 dark:border-white/[0.14]'
                }`}
              >
                <div>
                  <span className="liquid-glass-pill-blue inline-block rounded-full text-white text-[10.5px] font-semibold px-3 py-0.5 mb-2">
                    {plan.dayLabel}
                  </span>
                  <h3 className="text-[14px] font-semibold text-neutral-900 dark:text-white">
                    {plan.title}
                  </h3>
                  <p className="text-[11px] text-neutral-500 dark:text-[#B8B8B8] mt-1 tabular-nums">
                    {plan.calories} kcal · {plan.hydrationPct}% hydration
                  </p>
                </div>
                <div className="w-16 h-16 rounded-full overflow-hidden shrink-0">
                  <img
                    src={plan.image}
                    alt={plan.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover scale-125"
                  />
                </div>
              </button>
            );
          })}
        </div>

        <div className="rounded-[20px] p-5 border bg-white dark:bg-[#171717] border-neutral-200 dark:border-white/[0.14]">
          <h3 className="text-[15px] font-semibold text-neutral-900 dark:text-white mb-3.5">
            {activePlan.dayLabel} Meal Checklist — {activePlan.title}
          </h3>
          <div className="space-y-2.5">
            {activePlan.meals.map((meal, idx) => (
              <button
                key={meal.name}
                type="button"
                onClick={() => onToggleMeal(activePlan.id, idx)}
                className="w-full flex items-center justify-between gap-3 p-3.5 rounded-xl border bg-neutral-50 dark:bg-[#212121] border-neutral-200 dark:border-white/10 hover:border-[#E88B53]/50 text-left cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                      meal.completed
                        ? 'bg-[#7CC93E] border-[#7CC93E] text-white'
                        : 'border-neutral-400 dark:border-white/30'
                    }`}
                  >
                    {meal.completed && <Check className="w-3 h-3 stroke-[3]" />}
                  </span>
                  <div>
                    <p
                      className={`text-[13.5px] font-medium ${
                        meal.completed
                          ? 'line-through text-neutral-400'
                          : 'text-neutral-900 dark:text-white'
                      }`}
                    >
                      {meal.name}
                    </p>
                    <p className="text-[11px] text-neutral-500 dark:text-[#A3A3A3]">{meal.time}</p>
                  </div>
                </div>
                <span className="text-[12px] font-semibold text-[#E88B53] tabular-nums">
                  {meal.kcal} kcal
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Settings tab
  return (
    <div className="space-y-5 max-w-2xl">
      <div className="flex items-center gap-2.5">
        <span className="w-[2.5px] h-6 rounded-full bg-[#E88B53]" />
        <h2 className="text-[19px] font-semibold text-neutral-900 dark:text-white">
          Profile &amp; Dashboard Settings
        </h2>
      </div>

      <div className="rounded-[20px] p-5 border bg-white dark:bg-[#171717] border-neutral-200 dark:border-white/[0.14] space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={profile.avatar}
              alt={profile.fullName}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-full object-cover"
            />
            <div>
              <h3 className="text-[16px] font-semibold text-neutral-900 dark:text-white">
                {profile.fullName}
              </h3>
              <p className="text-[12px] text-neutral-500 dark:text-[#A3A3A3]">
                {profile.handle} · {profile.weightKg}kg · {profile.heightCm}cm · {profile.ageYrs}yrs
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenBodyModal}
            className="px-3.5 py-2 rounded-xl bg-neutral-100 dark:bg-[#262626] text-[12px] font-medium text-neutral-900 dark:text-white hover:bg-[#E88B53] hover:text-white transition-colors cursor-pointer"
          >
            Edit Measurements
          </button>
        </div>

        <div className="border-t border-white/10 pt-4 flex items-center justify-between gap-4">
          <div>
            <p className="text-[13.5px] font-medium text-white">
              Reset Demo Values
            </p>
            <p className="text-[11.5px] text-[#A3A3A3]">
              Restore initial steps, targets, diet plans, and schedule
            </p>
          </div>
          <button
            type="button"
            onClick={onResetAll}
            className="px-3.5 py-2 rounded-xl border border-white/20 text-[12px] font-medium text-neutral-200 hover:bg-white/10 cursor-pointer shrink-0"
          >
            Reset Defaults
          </button>
        </div>
      </div>
    </div>
  );
};
