import React, { useState } from 'react';
import { X, Check, Plus } from 'lucide-react';
import {
  ASSETS,
  DailyTargets,
  DietPlanItem,
  RunningStats,
  ScheduledWorkout,
  UserProfile,
} from '../data/fitnessData';

interface ModalShellProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

const ModalShell: React.FC<ModalShellProps> = ({ title, onClose, children }) => (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4"
    onClick={onClose}
  >
    <div
      className="liquid-glass w-full max-w-md rounded-[22px] p-5 bg-white/70 dark:!bg-[#141418]/45 backdrop-blur-md shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[16px] font-semibold text-neutral-900 dark:text-white">{title}</h3>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      {children}
    </div>
  </div>
);

export const TargetsModal: React.FC<{
  targets: DailyTargets;
  onSave: (next: DailyTargets) => void;
  onClose: () => void;
}> = ({ targets, onSave, onClose }) => {
  const [form, setForm] = useState(targets);

  return (
    <ModalShell title="My Daily Targets" onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave(form);
          onClose();
        }}
        className="space-y-3.5"
      >
        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="text-[11.5px] text-neutral-500 dark:text-neutral-400">Water (ml)</span>
            <input
              type="number"
              value={form.waterMl}
              onChange={(e) => setForm({ ...form, waterMl: Number(e.target.value) || 0 })}
              className="mt-1 w-full rounded-xl border bg-neutral-50 dark:bg-[#232323] border-neutral-200 dark:border-white/15 px-3 py-2 text-[14px] text-neutral-900 dark:text-white tabular-nums focus:outline-none focus:border-[#E88B53]"
            />
          </label>
          <label className="block">
            <span className="text-[11.5px] text-neutral-500 dark:text-neutral-400">Calories (kCal)</span>
            <input
              type="number"
              value={form.caloriesKcal}
              onChange={(e) => setForm({ ...form, caloriesKcal: Number(e.target.value) || 0 })}
              className="mt-1 w-full rounded-xl border bg-neutral-50 dark:bg-[#232323] border-neutral-200 dark:border-white/15 px-3 py-2 text-[14px] text-neutral-900 dark:text-white tabular-nums focus:outline-none focus:border-[#E88B53]"
            />
          </label>
          <label className="block">
            <span className="text-[11.5px] text-neutral-500 dark:text-neutral-400">Target Weight (Kg)</span>
            <input
              type="number"
              value={form.weightKg}
              onChange={(e) => setForm({ ...form, weightKg: Number(e.target.value) || 0 })}
              className="mt-1 w-full rounded-xl border bg-neutral-50 dark:bg-[#232323] border-neutral-200 dark:border-white/15 px-3 py-2 text-[14px] text-neutral-900 dark:text-white tabular-nums focus:outline-none focus:border-[#E88B53]"
            />
          </label>
          <label className="block">
            <span className="text-[11.5px] text-neutral-500 dark:text-neutral-400">Resting BPM</span>
            <input
              type="number"
              value={form.bpm}
              onChange={(e) => setForm({ ...form, bpm: Number(e.target.value) || 0 })}
              className="mt-1 w-full rounded-xl border bg-neutral-50 dark:bg-[#232323] border-neutral-200 dark:border-white/15 px-3 py-2 text-[14px] text-neutral-900 dark:text-white tabular-nums focus:outline-none focus:border-[#E88B53]"
            />
          </label>
        </div>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-[12.5px] font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl text-[12.5px] font-semibold bg-[#E88B53] hover:bg-[#f0965e] text-white cursor-pointer"
          >
            Save Targets
          </button>
        </div>
      </form>
    </ModalShell>
  );
};

export const RunLogModal: React.FC<{
  running: RunningStats;
  onLogRun: (km: number) => void;
  onClose: () => void;
}> = ({ running, onLogRun, onClose }) => {
  const [distance, setDistance] = useState(3);

  return (
    <ModalShell title="Log Running Session" onClose={onClose}>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-neutral-100 dark:bg-[#222222] p-3.5 text-center">
          <div>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Today&apos;s Distance</p>
            <p className="text-[20px] font-semibold text-neutral-900 dark:text-white tabular-nums">
              {running.todayKm} km
            </p>
          </div>
          <div>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">Total Covered</p>
            <p className="text-[20px] font-semibold text-neutral-900 dark:text-white tabular-nums">
              {running.totalCoveredKm} km
            </p>
          </div>
        </div>

        <label className="block">
          <span className="text-[12px] text-neutral-600 dark:text-neutral-300">
            Add Distance (km)
          </span>
          <input
            type="number"
            min={1}
            max={50}
            step={1}
            value={distance}
            onChange={(e) => setDistance(Math.max(1, Number(e.target.value) || 1))}
            className="mt-1.5 w-full rounded-xl border bg-neutral-50 dark:bg-[#232323] border-neutral-200 dark:border-white/15 px-3 py-2 text-[14px] text-neutral-900 dark:text-white tabular-nums focus:outline-none focus:border-[#E88B53]"
          />
        </label>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-[12.5px] font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onLogRun(distance);
              onClose();
            }}
            className="px-4 py-2 rounded-xl text-[12.5px] font-semibold bg-[#E88B53] hover:bg-[#f0965e] text-white cursor-pointer"
          >
            Add +{distance} km
          </button>
        </div>
      </div>
    </ModalShell>
  );
};

export const BodyStatsModal: React.FC<{
  profile: UserProfile;
  onSave: (weightKg: number, heightCm: number, ageYrs: number) => void;
  onClose: () => void;
}> = ({ profile, onSave, onClose }) => {
  const [weight, setWeight] = useState(profile.weightKg);
  const [height, setHeight] = useState(profile.heightCm);
  const [age, setAge] = useState(profile.ageYrs);

  return (
    <ModalShell title="Update Body Stats" onClose={onClose}>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave(weight, height, age);
          onClose();
        }}
        className="space-y-4"
      >
        <div className="grid grid-cols-3 gap-3">
          <label className="block">
            <span className="text-[11.5px] text-neutral-500 dark:text-neutral-400">Weight (kg)</span>
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border bg-neutral-50 dark:bg-[#232323] border-neutral-200 dark:border-white/15 px-3 py-2 text-[14px] text-neutral-900 dark:text-white tabular-nums"
            />
          </label>
          <label className="block">
            <span className="text-[11.5px] text-neutral-500 dark:text-neutral-400">Height (cm)</span>
            <input
              type="number"
              value={height}
              onChange={(e) => setHeight(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border bg-neutral-50 dark:bg-[#232323] border-neutral-200 dark:border-white/15 px-3 py-2 text-[14px] text-neutral-900 dark:text-white tabular-nums"
            />
          </label>
          <label className="block">
            <span className="text-[11.5px] text-neutral-500 dark:text-neutral-400">Age (yrs)</span>
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(Number(e.target.value) || 0)}
              className="mt-1 w-full rounded-xl border bg-neutral-50 dark:bg-[#232323] border-neutral-200 dark:border-white/15 px-3 py-2 text-[14px] text-neutral-900 dark:text-white tabular-nums"
            />
          </label>
        </div>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-[12.5px] font-medium text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-white/10 cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl text-[12.5px] font-semibold bg-[#E88B53] hover:bg-[#f0965e] text-white cursor-pointer"
          >
            Update
          </button>
        </div>
      </form>
    </ModalShell>
  );
};

export const DietPlanModal: React.FC<{
  plans: DietPlanItem[];
  activeDayId: string;
  onSelectDay: (id: string) => void;
  onToggleMeal: (planId: string, mealIndex: number) => void;
  onClose: () => void;
}> = ({ plans, activeDayId, onSelectDay, onToggleMeal, onClose }) => {
  const activePlan = plans.find((p) => p.id === activeDayId) ?? plans[1];

  return (
    <ModalShell title="Diet Plan Schedule" onClose={onClose}>
      <div className="space-y-4">
        <div className="flex gap-2">
          {plans.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onSelectDay(p.id)}
              className={`flex-1 py-2 rounded-xl text-[12px] font-semibold transition-colors cursor-pointer ${
                p.id === activePlan.id
                  ? 'bg-[#E88B53] text-white'
                  : 'bg-neutral-100 dark:bg-[#242424] text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-[#2c2c2c]'
              }`}
            >
              {p.dayLabel}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 p-3 rounded-2xl bg-neutral-100 dark:bg-[#232323]">
          <div className="w-14 h-14 rounded-full overflow-hidden shrink-0">
            <img
              src={activePlan.image}
              alt={activePlan.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-125"
            />
          </div>
          <div>
            <h4 className="text-[14px] font-semibold text-neutral-900 dark:text-white">
              {activePlan.title}
            </h4>
            <p className="text-[11.5px] text-neutral-500 dark:text-neutral-400 tabular-nums">
              {activePlan.calories} kcal · {activePlan.hydrationPct}% water-rich foods
            </p>
          </div>
        </div>

        <div className="space-y-2">
          {activePlan.meals.map((meal, idx) => (
            <button
              key={meal.name}
              type="button"
              onClick={() => onToggleMeal(activePlan.id, idx)}
              className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border bg-white dark:bg-[#202020] border-neutral-200 dark:border-white/10 hover:border-[#E88B53]/50 text-left cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span
                  className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border ${
                    meal.completed
                      ? 'bg-[#7CC93E] border-[#7CC93E] text-white'
                      : 'border-neutral-400 dark:border-white/30'
                  }`}
                >
                  {meal.completed && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <div className="min-w-0">
                  <p
                    className={`text-[13px] font-medium truncate ${
                      meal.completed
                        ? 'line-through text-neutral-400'
                        : 'text-neutral-900 dark:text-white'
                    }`}
                  >
                    {meal.name}
                  </p>
                  <p className="text-[10.5px] text-neutral-500 dark:text-neutral-400">{meal.time}</p>
                </div>
              </div>
              <span className="text-[11.5px] font-medium text-[#E88B53] tabular-nums whitespace-nowrap">
                {meal.kcal} kcal
              </span>
            </button>
          ))}
        </div>
      </div>
    </ModalShell>
  );
};

export const ScheduleModal: React.FC<{
  scheduled: ScheduledWorkout[];
  onAddWorkout: (workout: ScheduledWorkout) => void;
  onToggleComplete: (id: string) => void;
  onClose: () => void;
}> = ({ scheduled, onAddWorkout, onToggleComplete, onClose }) => {
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('Strengthens your muscles');
  const [dateRange, setDateRange] = useState('14-18 Feb');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddWorkout({
      id: `sched-${Date.now()}`,
      category: 'Fitness',
      title: title.trim(),
      subtitle: subtitle.trim() || 'Strengthens your muscles',
      dateRange: dateRange.trim() || '14-18 Feb',
      image: ASSETS.workoutGym,
      duration: '45 min',
      instructor: 'Coach Elena',
      completed: false,
    });
    setTitle('');
  };

  return (
    <ModalShell title="Scheduled Workouts" onClose={onClose}>
      <div className="space-y-4">
        <form onSubmit={handleAdd} className="space-y-2.5 p-3 rounded-2xl bg-neutral-100 dark:bg-[#222222]">
          <p className="text-[12px] font-semibold text-neutral-800 dark:text-white">
            Schedule New Session
          </p>
          <input
            type="text"
            placeholder="Workout title (e.g. HIIT Core Blast)"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full rounded-xl border bg-white dark:bg-[#191919] border-neutral-200 dark:border-white/15 px-3 py-2 text-[13px] text-neutral-900 dark:text-white focus:outline-none focus:border-[#E88B53]"
          />
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Subtitle"
              value={subtitle}
              onChange={(e) => setSubtitle(e.target.value)}
              className="flex-1 rounded-xl border bg-white dark:bg-[#191919] border-neutral-200 dark:border-white/15 px-3 py-2 text-[12.5px] text-neutral-900 dark:text-white focus:outline-none focus:border-[#E88B53]"
            />
            <input
              type="text"
              placeholder="Date range"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="w-28 rounded-xl border bg-white dark:bg-[#191919] border-neutral-200 dark:border-white/15 px-3 py-2 text-[12.5px] text-neutral-900 dark:text-white focus:outline-none focus:border-[#E88B53]"
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 rounded-xl bg-[#E88B53] hover:bg-[#f0965e] text-white text-[12.5px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Add to Schedule
          </button>
        </form>

        <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
          {scheduled.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between gap-3 p-2.5 rounded-xl border bg-white dark:bg-[#202020] border-neutral-200 dark:border-white/10"
            >
              <div className="min-w-0">
                <p
                  className={`text-[13px] font-semibold truncate ${
                    item.completed ? 'line-through text-neutral-400' : 'text-neutral-900 dark:text-white'
                  }`}
                >
                  {item.title}
                </p>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
                  {item.dateRange} · {item.duration}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onToggleComplete(item.id)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-medium cursor-pointer whitespace-nowrap ${
                  item.completed
                    ? 'bg-[#7CC93E]/20 text-[#7CC93E]'
                    : 'bg-neutral-100 dark:bg-white/10 text-neutral-700 dark:text-neutral-200'
                }`}
              >
                {item.completed ? 'Done' : 'Check in'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </ModalShell>
  );
};
