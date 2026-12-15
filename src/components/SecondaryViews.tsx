import React from 'react';
import { Check, Flame, Footprints, Moon, Heart, Plus } from 'lucide-react';
import {
  DietPlanItem,
  ScheduledWorkout,
  UserProfile,
  WEEKLY_ANALYTICS,
} from '../data/fitnessData';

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
}) => {
  if (tab === 'analytics') {
    const maxCal = Math.max(...WEEKLY_ANALYTICS.map((d) => d.calories));
    const maxSteps = Math.max(...WEEKLY_ANALYTICS.map((d) => d.steps));

    return (
      <div className="space-y-5">
        <div className="flex items-center gap-2.5">
          <span className="w-[2.5px] h-6 rounded-full bg-[#E88B53]" />
          <h2 className="text-[19px] font-semibold text-neutral-900 dark:text-white">
            Weekly Performance Analytics
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Weekly Calories Chart */}
          <div className="rounded-[20px] p-5 border bg-white dark:bg-[#171717] border-neutral-200 dark:border-white/[0.14]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-[14px] font-semibold text-neutral-900 dark:text-white">
                  Daily Calories Burned
                </h3>
                <p className="text-[11.5px] text-neutral-500 dark:text-[#A3A3A3]">
                  7-day rolling expenditure (kcal)
                </p>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#E88B53]/20 text-[#E88B53] flex items-center justify-center">
                <Flame className="w-4 h-4" />
              </span>
            </div>
            <div className="flex items-end justify-between gap-3 h-44 pt-4">
              {WEEKLY_ANALYTICS.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10.5px] text-neutral-500 dark:text-[#BDBDBD] tabular-nums">
                    {d.calories}
                  </span>
                  <div className="w-full max-w-[26px] h-28 bg-neutral-100 dark:bg-white/[0.06] rounded-full flex items-end overflow-hidden">
                    <div
                      style={{ height: `${Math.round((d.calories / maxCal) * 100)}%` }}
                      className="w-full rounded-full bg-[#E88B53]"
                    />
                  </div>
                  <span className="text-[11px] font-medium text-neutral-600 dark:text-[#CFCFCF]">
                    {d.day}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Weekly Steps Chart */}
          <div className="rounded-[20px] p-5 border bg-white dark:bg-[#171717] border-neutral-200 dark:border-white/[0.14]">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-[14px] font-semibold text-neutral-900 dark:text-white">
                  Daily Steps Volume
                </h3>
                <p className="text-[11.5px] text-neutral-500 dark:text-[#A3A3A3]">
                  7-day movement consistency
                </p>
              </div>
              <span className="w-8 h-8 rounded-full bg-[#7CC93E]/20 text-[#7CC93E] flex items-center justify-center">
                <Footprints className="w-4 h-4" />
              </span>
            </div>
            <div className="flex items-end justify-between gap-3 h-44 pt-4">
              {WEEKLY_ANALYTICS.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <span className="text-[10.5px] text-neutral-500 dark:text-[#BDBDBD] tabular-nums">
                    {(d.steps / 1000).toFixed(1)}k
                  </span>
                  <div className="w-full max-w-[26px] h-28 bg-neutral-100 dark:bg-white/[0.06] rounded-full flex items-end overflow-hidden">
                    <div
                      style={{ height: `${Math.round((d.steps / maxSteps) * 100)}%` }}
                      className="w-full rounded-full bg-[#7CC93E]"
                    />
                  </div>
                  <span className="text-[11px] font-medium text-neutral-600 dark:text-[#CFCFCF]">
                    {d.day}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Table */}
        <div className="rounded-[20px] border bg-white dark:bg-[#171717] border-neutral-200 dark:border-white/[0.14] overflow-hidden">
          <div className="px-5 py-3.5 border-b border-neutral-200 dark:border-white/10">
            <h3 className="text-[14px] font-semibold text-neutral-900 dark:text-white">
              Recovery &amp; Vitals Breakdown
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="border-b border-neutral-200 dark:border-white/10 text-neutral-500 dark:text-[#A3A3A3]">
                  <th className="py-3 px-5 font-medium">Day</th>
                  <th className="py-3 px-5 font-medium">Calories</th>
                  <th className="py-3 px-5 font-medium">Steps</th>
                  <th className="py-3 px-5 font-medium">Heart Rate</th>
                  <th className="py-3 px-5 font-medium">Sleep</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-white/[0.07] tabular-nums">
                {WEEKLY_ANALYTICS.map((row) => (
                  <tr key={row.day} className="hover:bg-neutral-50 dark:hover:bg-white/[0.03]">
                    <td className="py-3 px-5 font-medium text-neutral-900 dark:text-white">{row.day}</td>
                    <td className="py-3 px-5 text-[#E88B53] font-medium">{row.calories} kcal</td>
                    <td className="py-3 px-5 text-[#7CC93E] font-medium">{row.steps.toLocaleString()}</td>
                    <td className="py-3 px-5 text-[#C55484] flex items-center gap-1.5">
                      <Heart className="w-3.5 h-3.5" /> {row.hr} bpm
                    </td>
                    <td className="py-3 px-5 text-[#4E6BA6]">
                      <span className="inline-flex items-center gap-1.5">
                        <Moon className="w-3.5 h-3.5" /> {row.sleep} hrs
                      </span>
                    </td>
                  </tr>
                ))}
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
          <button
            type="button"
            onClick={onOpenScheduleModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E88B53] hover:bg-[#f19761] text-white text-[12.5px] font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add Session
          </button>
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
