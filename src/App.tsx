import React, { useEffect, useState } from 'react';
import {
  Search,
  Bell,
  ChevronDown,
  Link2,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  MetallicInsightsBulbIcon,
  NavAnalyticsIcon,
  NavNutritionIcon,
  NavOverviewIcon,
  NavScheduleIcon,
  NavSettingsIcon,
} from './components/SculptedIcons';
import {
  DailyTargets,
  DietPlanItem,
  INITIAL_DIET_PLANS,
  INITIAL_METRICS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFILE,
  INITIAL_RUNNING,
  INITIAL_SCHEDULED,
  INITIAL_TARGETS,
  NotificationItem,
  RunningStats,
  ScheduledWorkout,
  UserProfile,
} from './data/fitnessData';
import { MetricCards } from './components/MetricCards';
import { MiddleWidgets } from './components/MiddleWidgets';
import { DietPlanSection } from './components/DietPlanSection';
import { RightPanel } from './components/RightPanel';
import {
  BodyStatsModal,
  DietPlanModal,
  RunLogModal,
  ScheduleModal,
  TargetsModal,
} from './components/Modals';
import { NavTab, SecondaryViews } from './components/SecondaryViews';
import { AmplitudeOverview } from './components/AmplitudeOverview';
import { RevenueOverview } from './components/RevenueOverview';
import { useToast } from './components/ToastContext';

const STORAGE_KEY = 'finess_dashboard_state_v1';

interface PersistedState {
  profile: UserProfile;
  metrics: typeof INITIAL_METRICS;
  targets: DailyTargets;
  running: RunningStats;
  dietPlans: DietPlanItem[];
  activeDayId: string;
  scheduled: ScheduledWorkout[];
}

function loadInitialState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      return {
        profile: parsed.profile ?? INITIAL_PROFILE,
        metrics: parsed.metrics ?? INITIAL_METRICS,
        targets: parsed.targets ?? INITIAL_TARGETS,
        running: parsed.running ?? INITIAL_RUNNING,
        dietPlans: parsed.dietPlans ?? INITIAL_DIET_PLANS,
        activeDayId: parsed.activeDayId ?? 'day-2',
        scheduled: parsed.scheduled ?? INITIAL_SCHEDULED,
      };
    }
  } catch {
    // Fallback to initial defaults if storage is unavailable
  }
  return {
    profile: INITIAL_PROFILE,
    metrics: INITIAL_METRICS,
    targets: INITIAL_TARGETS,
    running: INITIAL_RUNNING,
    dietPlans: INITIAL_DIET_PLANS,
    activeDayId: 'day-2',
    scheduled: INITIAL_SCHEDULED,
  };
}

export default function App() {
  const { showToast } = useToast();
  const initial = loadInitialState();

  const [profile, setProfile] = useState<UserProfile>(initial.profile);
  const [metrics, setMetrics] = useState(initial.metrics);
  const [targets, setTargets] = useState<DailyTargets>(initial.targets);
  const [running, setRunning] = useState<RunningStats>(initial.running);
  const [dietPlans, setDietPlans] = useState<DietPlanItem[]>(initial.dietPlans);
  const [activeDayId, setActiveDayId] = useState<string>(initial.activeDayId);
  const [scheduled, setScheduled] = useState<ScheduledWorkout[]>(initial.scheduled);

  const [activeNav, setActiveNav] = useState<NavTab>('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);

  // Popovers & Modals
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const [openModal, setOpenModal] = useState<
    null | 'targets' | 'run' | 'body' | 'diet' | 'schedule'
  >(null);

  // Always enforce dark mode
  useEffect(() => {
    document.documentElement.classList.add('dark');
    document.body.style.backgroundColor = '#0A0A0A';
  }, []);

  // Persist user changes locally
  useEffect(() => {
    try {
      const payload: PersistedState = {
        profile,
        metrics,
        targets,
        running,
        dietPlans,
        activeDayId,
        scheduled,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota errors
    }
  }, [profile, metrics, targets, running, dietPlans, activeDayId, scheduled]);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleResetAll = () => {
    setProfile(INITIAL_PROFILE);
    setMetrics(INITIAL_METRICS);
    setTargets(INITIAL_TARGETS);
    setRunning(INITIAL_RUNNING);
    setDietPlans(INITIAL_DIET_PLANS);
    setActiveDayId('day-2');
    setScheduled(INITIAL_SCHEDULED);
    setNotifications(INITIAL_NOTIFICATIONS);
    setSelectedDate(null);
    setSearchQuery('');
    showToast({
      title: 'Demo data restored',
      description: 'All fitness metrics and schedules reset to defaults.',
      variant: 'warning',
    });
  };

  const handleToggleMeal = (planId: string, mealIndex: number) => {
    const plan = dietPlans.find((p) => p.id === planId);
    const meal = plan?.meals[mealIndex];
    setDietPlans((prev) =>
      prev.map((p) =>
        p.id === planId
          ? {
              ...p,
              meals: p.meals.map((m, idx) =>
                idx === mealIndex ? { ...m, completed: !m.completed } : m
              ),
            }
          : p
      )
    );
    if (meal) {
      showToast({
        title: meal.completed ? 'Meal unmarked' : 'Meal completed',
        description: `${meal.name} (${meal.kcal} kcal)`,
        variant: 'success',
      });
    }
  };

  const handleToggleWorkoutComplete = (id: string) => {
    const target = scheduled.find((w) => w.id === id);
    setScheduled((prev) =>
      prev.map((w) => (w.id === id ? { ...w, completed: !w.completed } : w))
    );
    if (target) {
      showToast({
        title: target.completed ? 'Workout reopened' : 'Workout completed',
        description: target.title,
        variant: 'success',
      });
    }
  };

  const handleDeleteWorkout = (id: string) => {
    const target = scheduled.find((w) => w.id === id);
    setScheduled((prev) => prev.filter((w) => w.id !== id));
    showToast({
      title: 'Workout removed',
      description: target ? `${target.title} removed from schedule.` : undefined,
      variant: 'warning',
    });
  };

  const handleAddWorkout = (workout: ScheduledWorkout) => {
    setScheduled((prev) => [workout, ...prev]);
    showToast({
      title: 'Workout scheduled',
      description: `${workout.title} · ${workout.dateRange}`,
      variant: 'success',
    });
  };

  const navItems: {
    id: NavTab;
    label: string;
    renderIcon: (active: boolean) => React.ReactNode;
  }[] = [
    {
      id: 'dashboard',
      label: 'Overview',
      renderIcon: (active) => <NavOverviewIcon className="w-[20px] h-[20px]" active={active} />,
    },
    {
      id: 'analytics',
      label: 'Activity Analytics',
      renderIcon: (active) => <NavAnalyticsIcon className="w-[20px] h-[20px]" active={active} />,
    },
    {
      id: 'schedule',
      label: 'Schedule',
      renderIcon: (active) => <NavScheduleIcon className="w-[20px] h-[20px]" active={active} />,
    },
    {
      id: 'nutrition',
      label: 'Revenue & Finance',
      renderIcon: (active) => <NavNutritionIcon className="w-[20px] h-[20px]" active={active} />,
    },
    {
      id: 'community',
      label: 'Amplitude Data AI Overview',
      renderIcon: (active) => (
        <MetallicInsightsBulbIcon className="w-[21px] h-[21px]" active={active} />
      ),
    },
    {
      id: 'settings',
      label: 'Settings',
      renderIcon: (active) => <NavSettingsIcon className="w-[20px] h-[20px]" active={active} />,
    },
  ];

  return (
    <div className="min-h-screen w-full flex bg-[#0A0A0A] text-white">
      {/* DESKTOP ATTACHED LEFT SIDEBAR (Hidden on mobile — becomes Floating Liquid Glass Island) */}
      <aside
        aria-label="Primary Navigation"
        className="hidden md:flex sticky top-0 h-screen w-[76px] shrink-0 flex-col items-center py-5 border-r bg-[#161616] border-white/[0.10] z-30"
      >
        <nav className="flex flex-col items-center gap-4 mt-1">
          {navItems.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                title={item.label}
                onClick={() => setActiveNav(item.id)}
                className={`group w-[44px] h-[44px] rounded-[13px] flex items-center justify-center transition-all duration-150 cursor-pointer ${
                  active
                    ? 'liquid-glass-orb-orange text-white shadow-[0_6px_18px_rgba(232,139,83,0.35)]'
                    : 'hover:bg-white/[0.07]'
                }`}
              >
                <span
                  className={`inline-flex transition-all duration-150 ${
                    active ? 'drop-shadow-[0_1px_2px_rgba(120,45,8,0.4)]' : 'group-hover:brightness-125'
                  }`}
                >
                  {item.renderIcon(active)}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* ATTACHED WORKSPACE (Top Header + Dashboard Body) */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* ATTACHED TOP HEADER */}
        <header className="sticky top-0 z-30 w-full border-b border-white/[0.07]">
          {/* Dedicated backdrop layer so child popovers keep their own live backdrop-filter over main content */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[#08080A]/92 backdrop-blur-md"
          />

          <div className="px-4 sm:px-5 lg:px-6 h-[68px] md:h-[76px] flex items-center justify-between gap-3 sm:gap-4">
            {/* Left: Clean Page Title */}
            <h1 className="text-[21px] sm:text-[24px] md:text-[26px] font-normal tracking-[-0.02em] text-[#F5F5F7] leading-none truncate">
              {activeNav === 'dashboard'
                ? 'Overview'
                : activeNav === 'analytics'
                  ? 'Analytics'
                  : activeNav === 'schedule'
                    ? 'Schedule'
                    : activeNav === 'nutrition'
                      ? 'Revenue'
                      : activeNav === 'community'
                        ? 'AI Overview'
                        : 'Settings'}
            </h1>

            {/* Right Cluster: Search Pill + Profile Pill + Notification Bell */}
            <div className="flex items-center gap-2 sm:gap-2.5 md:gap-3 shrink-0">
              {/* Desktop Liquid-Glass Search Pill */}
              <div className="hidden md:flex items-center liquid-glass-specular-search rounded-full h-[46px] w-[220px] lg:w-[268px]">
                <Search className="w-[16px] h-[16px] text-[#8E8E98] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10 stroke-[1.9]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search"
                  aria-label="Search workouts, metrics, or diet plans"
                  className="relative z-10 w-full h-full pl-11 pr-9 rounded-full text-[13.5px] bg-transparent text-[#F5F5F7] placeholder:text-[#84848E] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white cursor-pointer z-10"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {/* Mobile Search Toggle Orb */}
              <button
                type="button"
                aria-label="Toggle search"
                onClick={() => {
                  setShowMobileSearch((s) => !s);
                  setShowNotifications(false);
                  setShowProfileMenu(false);
                }}
                className="md:hidden liquid-glass-header-pill w-[42px] h-[42px] rounded-full flex items-center justify-center text-[#E5E5EA] hover:text-white cursor-pointer"
              >
                {showMobileSearch ? (
                  <X className="w-[17px] h-[17px]" />
                ) : (
                  <Search className="w-[17px] h-[17px]" />
                )}
              </button>

              {/* Liquid-Glass Profile Pill */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => {
                    setShowProfileMenu((s) => !s);
                    setShowNotifications(false);
                    setShowMobileSearch(false);
                  }}
                  className="liquid-glass-header-pill h-[42px] md:h-[46px] rounded-full pl-1.5 pr-2.5 sm:pr-4 flex items-center gap-2.5 sm:gap-3 text-left group cursor-pointer"
                >
                  <div className="w-[32px] h-[32px] md:w-[36px] md:h-[36px] rounded-full overflow-hidden shrink-0 ring-1 ring-white/15">
                    <img
                      src={profile.avatar}
                      alt={profile.fullName}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="hidden sm:flex flex-col min-w-0 leading-tight">
                    <span className="text-[13px] font-medium text-[#F5F5F7] whitespace-nowrap">
                      {profile.fullName}
                    </span>
                    <span className="text-[11.5px] text-[#8E8E96] whitespace-nowrap mt-0.5">
                      {profile.email ?? 'sam.lionel@gmail.com'}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-[15px] h-[15px] text-[#A2A2AA] group-hover:text-white transition-transform duration-150 sm:ml-3 shrink-0 ${
                      showProfileMenu ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {showProfileMenu && (
                  <div className="liquid-glass-popover right-0 mt-2.5 w-52 rounded-[18px] py-1.5 text-[12.5px] z-50">
                    <div className="sm:hidden px-3.5 py-2 border-b border-white/10">
                      <p className="text-[13px] font-semibold text-white">{profile.fullName}</p>
                      <p className="text-[11px] text-white/55">
                        {profile.email ?? 'sam.lionel@gmail.com'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenModal('body');
                        setShowProfileMenu(false);
                      }}
                      className="w-full px-3.5 py-2 text-left text-neutral-200 hover:bg-white/10 cursor-pointer"
                    >
                      Edit Body Stats
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenModal('targets');
                        setShowProfileMenu(false);
                      }}
                      className="w-full px-3.5 py-2 text-left text-neutral-200 hover:bg-white/10 cursor-pointer"
                    >
                      Edit Daily Targets
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setOpenModal('run');
                        setShowProfileMenu(false);
                      }}
                      className="w-full px-3.5 py-2 text-left flex items-center gap-2 text-neutral-200 hover:bg-white/10 cursor-pointer"
                    >
                      <SlidersHorizontal className="w-3.5 h-3.5 text-[#E88B53]" />
                      Log Run Session
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const url = `${window.location.origin}${window.location.pathname}?tab=${activeNav}`;
                        if (navigator.clipboard?.writeText) {
                          navigator.clipboard.writeText(url).catch(() => {});
                        }
                        setShowProfileMenu(false);
                        showToast({
                          title: 'Dashboard link copied',
                          description: 'Current page URL copied to your clipboard.',
                          variant: 'success',
                        });
                      }}
                      className="w-full px-3.5 py-2 text-left flex items-center gap-2 text-neutral-200 hover:bg-white/10 cursor-pointer"
                    >
                      <Link2 className="w-3.5 h-3.5 text-[#7BB5FF]" />
                      Copy Dashboard Link
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveNav('settings');
                        setShowProfileMenu(false);
                      }}
                      className="w-full px-3.5 py-2 text-left text-neutral-200 hover:bg-white/10 cursor-pointer"
                    >
                      Preferences
                    </button>
                    <div className="my-1 border-t border-white/10" />
                    <button
                      type="button"
                      onClick={() => {
                        handleResetAll();
                        setShowProfileMenu(false);
                      }}
                      className="w-full px-3.5 py-2 text-left flex items-center gap-2 text-neutral-300 hover:bg-white/10 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-neutral-400" />
                      Reset Demo Data
                    </button>
                  </div>
                )}
              </div>

              {/* Liquid-Glass Circular Notification Bell Orb */}
              <div className="relative">
                <button
                  type="button"
                  aria-label="Notifications"
                  onClick={() => {
                    setShowNotifications((s) => !s);
                    setShowProfileMenu(false);
                    setShowMobileSearch(false);
                  }}
                  className="liquid-glass-header-pill w-[42px] h-[42px] md:w-[46px] md:h-[46px] rounded-full flex items-center justify-center text-[#ECECF0] hover:text-white cursor-pointer"
                >
                  <span className="relative inline-flex items-center justify-center">
                    <Bell className="w-[18px] h-[18px] stroke-[1.8]" />
                    {unreadCount > 0 && (
                      <span
                        aria-label={`${unreadCount} unread notifications`}
                        className="absolute top-[1px] right-[1px] w-[7px] h-[7px] rounded-full bg-[#FF5A26] ring-[1.5px] ring-[#151518]"
                      />
                    )}
                  </span>
                </button>

                {showNotifications && (
                  <div className="liquid-glass-popover !fixed sm:!absolute left-3 right-3 top-[74px] sm:left-auto sm:right-0 sm:top-auto sm:mt-2.5 sm:w-80 rounded-[20px] p-3.5 z-50">
                    <div className="flex items-center justify-between px-1 pb-2.5 border-b border-white/12">
                      <span className="text-[13.5px] font-semibold text-white">
                        Notifications
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
                          showToast({
                            title: 'All notifications read',
                            description: 'Your inbox is now up to date.',
                            variant: 'info',
                          });
                        }}
                        className="text-[11px] font-medium text-[#E88B53] hover:underline cursor-pointer"
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="divide-y divide-white/[0.09] max-h-64 overflow-y-auto">
                      {notifications.map((n) => (
                        <div key={n.id} className="py-2.5 px-1">
                          <p
                            className={`text-[12.5px] leading-snug ${
                              n.read ? 'text-white/65' : 'text-white font-medium'
                            }`}
                          >
                            {n.title}
                          </p>
                          <p className="text-[10.5px] text-white/45 mt-0.5">{n.time}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Expandable Liquid-Glass Search Bar */}
          {showMobileSearch && (
            <div className="md:hidden px-4 pb-3 pt-0.5">
              <div className="liquid-glass-specular-search rounded-full w-full h-[42px] flex items-center">
                <Search className="w-4 h-4 text-[#8E8E98] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none z-10" />
                <input
                  type="text"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search"
                  aria-label="Search workouts, metrics, or diet plans"
                  className="relative z-10 w-full h-full pl-11 pr-9 rounded-full text-[13.5px] bg-transparent text-white placeholder:text-[#84848E] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-300 hover:text-white cursor-pointer z-10"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          )}
        </header>

        {/* MAIN DASHBOARD WORKSPACE BODY (Extra bottom padding on mobile for Floating Liquid Glass Island) */}
        <main className="flex-1 px-4 pt-4 pb-28 sm:px-5 md:pb-5 lg:px-6 lg:py-4">
          {activeNav === 'community' ? (
            <AmplitudeOverview />
          ) : activeNav === 'nutrition' ? (
            <RevenueOverview />
          ) : activeNav === 'analytics' || activeNav === 'schedule' ? (
            <SecondaryViews
              tab={activeNav}
              profile={profile}
              dietPlans={dietPlans}
              activeDayId={activeDayId}
              scheduled={scheduled}
              onSelectDay={setActiveDayId}
              onToggleMeal={handleToggleMeal}
              onToggleWorkoutComplete={handleToggleWorkoutComplete}
              onOpenScheduleModal={() => setOpenModal('schedule')}
              onOpenBodyModal={() => setOpenModal('body')}
              onResetAll={handleResetAll}
              onBackToAccount={() => {
                setActiveNav('settings');
                showToast({
                  title: 'Returned to My Account',
                  description: 'Viewing your profile and security settings.',
                  variant: 'success',
                });
              }}
            />
          ) : (
            <div className="flex flex-col xl:flex-row items-start gap-4">
              {/* Primary Left-Center Content Column */}
              <div className="flex-1 min-w-0 w-full space-y-4">
                {activeNav === 'dashboard' ? (
                  <>
                    {/* Row 1: Calories, Heart Rate, Steps, Sleep */}
                    <MetricCards
                      calories={metrics.calories}
                      heartRate={metrics.heartRate}
                      steps={metrics.steps}
                      stepsGoal={metrics.stepsGoal}
                      sleepHours={metrics.sleepHours}
                      onAddSteps={(delta) => {
                        setMetrics((m) => ({ ...m, steps: m.steps + delta }));
                        showToast({
                          title: `+${delta.toLocaleString()} steps logged`,
                          description: `Daily total is now ${(metrics.steps + delta).toLocaleString()} steps.`,
                          variant: 'accent',
                        });
                      }}
                      onAddCalories={(delta) => {
                        setMetrics((m) => ({ ...m, calories: m.calories + delta }));
                        showToast({
                          title: `+${delta} kcal logged`,
                          description: `Active burn updated to ${(metrics.calories + delta).toLocaleString()} kcal.`,
                          variant: 'accent',
                        });
                      }}
                      searchQuery={searchQuery}
                    />

                    {/* Row 2: My Daily Target + Running with resistance band */}
                    <MiddleWidgets
                      targets={targets}
                      running={running}
                      onOpenTargetsModal={() => setOpenModal('targets')}
                      onOpenRunModal={() => setOpenModal('run')}
                      onQuickWater={() => {
                        setTargets((t) => ({ ...t, waterMl: t.waterMl + 200 }));
                        showToast({
                          title: '+200 ml water logged',
                          description: `Hydration is now ${targets.waterMl + 200} ml today.`,
                          variant: 'info',
                        });
                      }}
                      searchQuery={searchQuery}
                    />

                    {/* Row 3: Diet Plan */}
                    <DietPlanSection
                      plans={dietPlans}
                      activeDayId={activeDayId}
                      onSelectDay={(dayId) => {
                        setActiveDayId(dayId);
                        const chosen = dietPlans.find((p) => p.id === dayId);
                        if (chosen) {
                          showToast({
                            title: `${chosen.dayLabel} selected`,
                            description: chosen.title,
                            variant: 'info',
                          });
                        }
                      }}
                      onOpenDietModal={(dayId) => {
                        if (dayId) setActiveDayId(dayId);
                        setOpenModal('diet');
                      }}
                      searchQuery={searchQuery}
                    />
                  </>
                ) : (
                  <SecondaryViews
                    tab={activeNav}
                    profile={profile}
                    dietPlans={dietPlans}
                    activeDayId={activeDayId}
                    scheduled={scheduled}
                    onSelectDay={setActiveDayId}
                    onToggleMeal={handleToggleMeal}
                    onToggleWorkoutComplete={handleToggleWorkoutComplete}
                    onOpenScheduleModal={() => setOpenModal('schedule')}
                    onOpenBodyModal={() => setOpenModal('body')}
                    onResetAll={handleResetAll}
                    onBackToAccount={() => {
                      setActiveNav('settings');
                      showToast({
                        title: 'Returned to My Account',
                        description: 'Viewing your profile and security settings.',
                        variant: 'success',
                      });
                    }}
                  />
                )}
              </div>

              {/* Right Sidebar Column (Body Stats, Calendar, Scheduled) */}
              <div className="w-full xl:w-[328px] shrink-0">
                <RightPanel
                  profile={profile}
                  scheduled={scheduled}
                  selectedDate={selectedDate}
                  onSelectDate={setSelectedDate}
                  onOpenBodyModal={() => setOpenModal('body')}
                  onOpenScheduleModal={() => setOpenModal('schedule')}
                  onToggleWorkoutComplete={handleToggleWorkoutComplete}
                  onDeleteWorkout={handleDeleteWorkout}
                  searchQuery={searchQuery}
                />
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MOBILE FLOATING LIQUID GLASS BOTTOM NAVBAR ISLAND */}
      <nav
        aria-label="Mobile Navigation"
        className="md:hidden fixed bottom-4 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-28px)] max-w-[360px]"
      >
        <div className="liquid-glass-island relative rounded-full px-2.5 py-2 flex items-center justify-between">
          {navItems.map((item) => {
            const active = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                aria-current={active ? 'page' : undefined}
                onClick={() => {
                  setActiveNav(item.id);
                  setShowNotifications(false);
                  setShowProfileMenu(false);
                }}
                className={`group relative z-10 w-[44px] h-[44px] rounded-full flex items-center justify-center transition-all duration-200 cursor-pointer ${
                  active
                    ? 'liquid-glass-orb-orange text-white scale-[1.03]'
                    : 'hover:bg-white/10 active:scale-95'
                }`}
              >
                <span
                  className={`inline-flex transition-all duration-150 ${
                    active ? 'drop-shadow-[0_1px_2px_rgba(120,45,8,0.4)]' : 'group-hover:brightness-125'
                  }`}
                >
                  {item.renderIcon(active)}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* INTERACTIVE MODALS */}
      {openModal === 'targets' && (
        <TargetsModal
          targets={targets}
          onSave={(updated) => {
            setTargets(updated);
            showToast({
              title: 'Daily targets saved',
              description: `${updated.waterMl}ml water · ${updated.caloriesKcal} kcal`,
              variant: 'success',
            });
          }}
          onClose={() => setOpenModal(null)}
        />
      )}

      {openModal === 'run' && (
        <RunLogModal
          running={running}
          onLogRun={(km) => {
            setRunning((r) => ({
              ...r,
              todayKm: r.todayKm + km,
              totalCoveredKm: r.totalCoveredKm + km,
            }));
            setMetrics((m) => ({
              ...m,
              calories: m.calories + km * 62,
              steps: m.steps + km * 1250,
            }));
            showToast({
              title: `${km} km run logged`,
              description: `+${km * 62} kcal and +${(km * 1250).toLocaleString()} steps added.`,
              variant: 'accent',
            });
          }}
          onClose={() => setOpenModal(null)}
        />
      )}

      {openModal === 'body' && (
        <BodyStatsModal
          profile={profile}
          onSave={(weightKg, heightCm, ageYrs) => {
            setProfile((p) => ({ ...p, weightKg, heightCm, ageYrs }));
            showToast({
              title: 'Body stats updated',
              description: `${weightKg}kg · ${heightCm}cm · ${ageYrs}yrs`,
              variant: 'success',
            });
          }}
          onClose={() => setOpenModal(null)}
        />
      )}

      {openModal === 'diet' && (
        <DietPlanModal
          plans={dietPlans}
          activeDayId={activeDayId}
          onSelectDay={setActiveDayId}
          onToggleMeal={handleToggleMeal}
          onClose={() => setOpenModal(null)}
        />
      )}

      {openModal === 'schedule' && (
        <ScheduleModal
          scheduled={scheduled}
          onAddWorkout={handleAddWorkout}
          onToggleComplete={handleToggleWorkoutComplete}
          onClose={() => setOpenModal(null)}
        />
      )}
    </div>
  );
}
