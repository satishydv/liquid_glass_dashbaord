export interface UserProfile {
  firstName: string;
  fullName: string;
  handle: string;
  email?: string;
  avatar: string;
  weightKg: number;
  heightCm: number;
  ageYrs: number;
}

export interface DailyTargets {
  waterMl: number;
  waterGoalMl: number;
  caloriesKcal: number;
  caloriesGoalKcal: number;
  weightKg: number;
  targetWeightKg: number;
  bpm: number;
}

export interface RunningStats {
  todayKm: number;
  totalCoveredKm: number;
  weeklyGoalKm: number;
  paceMinPerKm: string;
}

export interface DietPlanItem {
  id: string;
  dayNumber: number;
  dayLabel: string;
  title: string;
  description: string;
  image: string;
  calories: number;
  hydrationPct: number;
  meals: {
    time: string;
    name: string;
    kcal: number;
    completed: boolean;
  }[];
}

export interface ScheduledWorkout {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  dateRange: string;
  image: string;
  imageClass?: string;
  duration: string;
  instructor: string;
  completed?: boolean;
  calendarDay?: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  time: string;
  read: boolean;
  accent: 'orange' | 'green' | 'pink' | 'blue';
}

export const ASSETS = {
  avatar: '/src/assets/images/sam_avatar_1797263846489.jpg',
  runner: '/src/assets/images/running_woman_1797263845311.jpg',
  dietFruits: '/src/assets/images/diet_fruits_bowl_1797263847327.jpg',
  dietVegetables: '/src/assets/images/diet_vegetables_bowl_1797263847373.jpg',
  dietMixed: '/src/assets/images/diet_mixed_bowl_1797263847966.jpg',
  workoutGym: '/src/assets/images/workout_cardio_gym_1797263849651.jpg',
} as const;

export const INITIAL_PROFILE: UserProfile = {
  firstName: 'Sam',
  fullName: 'Sam Lionel',
  handle: '@tsworks',
  email: 'sam.lionel@gmail.com',
  avatar: ASSETS.avatar,
  weightKg: 75,
  heightCm: 180,
  ageYrs: 26,
};

export const INITIAL_METRICS = {
  calories: 1428,
  heartRate: 104,
  steps: 9886,
  stepsGoal: 15500,
  sleepHours: 8.5,
};

export const CALORIE_BARS = [
  { label: '06:00', height: 28, kcal: 84, accent: false },
  { label: '08:00', height: 56, kcal: 168, accent: true },
  { label: '10:00', height: 42, kcal: 122, accent: false },
  { label: '12:00', height: 70, kcal: 215, accent: true },
  { label: '14:00', height: 44, kcal: 118, accent: false },
  { label: '16:00', height: 88, kcal: 286, accent: true },
  { label: '17:00', height: 48, kcal: 132, accent: false },
  { label: '18:00', height: 64, kcal: 184, accent: true },
  { label: '19:00', height: 44, kcal: 112, accent: false },
  { label: '20:00', height: 34, kcal: 76, accent: true },
  { label: '21:00', height: 56, kcal: 148, accent: true },
];

export const SLEEP_BARS = [
  { label: '22:30', height: 42, stage: 'Light', mins: 45, accent: false },
  { label: '23:15', height: 56, stage: 'Deep', mins: 55, accent: true },
  { label: '00:10', height: 48, stage: 'Light', mins: 42, accent: false },
  { label: '01:00', height: 74, stage: 'Deep', mins: 68, accent: true },
  { label: '02:10', height: 54, stage: 'REM', mins: 48, accent: false },
  { label: '03:00', height: 86, stage: 'Deep', mins: 72, accent: true },
  { label: '04:15', height: 44, stage: 'Light', mins: 38, accent: false },
  { label: '05:00', height: 64, stage: 'REM', mins: 54, accent: true },
  { label: '05:55', height: 48, stage: 'Light', mins: 36, accent: false },
  { label: '06:30', height: 58, stage: 'REM', mins: 44, accent: true },
  { label: '07:00', height: 52, stage: 'Awake', mins: 18, accent: false },
];

export const INITIAL_TARGETS: DailyTargets = {
  waterMl: 2300,
  waterGoalMl: 3000,
  caloriesKcal: 890,
  caloriesGoalKcal: 1800,
  weightKg: 65,
  targetWeightKg: 65,
  bpm: 65,
};

export const INITIAL_RUNNING: RunningStats = {
  todayKm: 12,
  totalCoveredKm: 328,
  weeklyGoalKm: 50,
  paceMinPerKm: '4:52',
};

export const INITIAL_DIET_PLANS: DietPlanItem[] = [
  {
    id: 'day-1',
    dayNumber: 1,
    dayLabel: 'Day 1',
    title: 'Fruits only',
    description: 'It contains most water contain in it.',
    image: ASSETS.dietFruits,
    calories: 1180,
    hydrationPct: 92,
    meals: [
      { time: '08:00 AM', name: 'Mixed Berry & Kiwi Bowl', kcal: 310, completed: true },
      { time: '12:30 PM', name: 'Mango, Watermelon & Mint Plate', kcal: 420, completed: true },
      { time: '04:30 PM', name: 'Apple Slices & Citrus Mix', kcal: 210, completed: false },
      { time: '07:15 PM', name: 'Pomegranate & Berry Medley', kcal: 240, completed: false },
    ],
  },
  {
    id: 'day-2',
    dayNumber: 2,
    dayLabel: 'Day 2',
    title: 'Vegetables only',
    description: 'It contains most water contain in it.',
    image: ASSETS.dietVegetables,
    calories: 1090,
    hydrationPct: 89,
    meals: [
      { time: '08:15 AM', name: 'Cucumber, Spinach & Herb Bowl', kcal: 240, completed: true },
      { time: '01:00 PM', name: 'Crisp Radish & Garden Leaf Salad', kcal: 390, completed: true },
      { time: '04:00 PM', name: 'Roasted Zucchini & Cherry Tomatoes', kcal: 210, completed: false },
      { time: '07:30 PM', name: 'Steamed Greens & Lemon Dressing', kcal: 250, completed: false },
    ],
  },
  {
    id: 'day-3',
    dayNumber: 3,
    dayLabel: 'Day 3',
    title: 'Fruits & Vegetables only',
    description: 'It contains most water contain in it.',
    image: ASSETS.dietMixed,
    calories: 1340,
    hydrationPct: 94,
    meals: [
      { time: '08:00 AM', name: 'Avocado, Berry & Chia Greens Bowl', kcal: 380, completed: false },
      { time: '12:45 PM', name: 'Mediterranean Tomato & Berry Salad', kcal: 440, completed: false },
      { time: '04:15 PM', name: 'Cucumber, Kiwi & Pumpkin Seeds', kcal: 230, completed: false },
      { time: '07:15 PM', name: 'Harvest Greens & Citrus Bowl', kcal: 290, completed: false },
    ],
  },
];

export const INITIAL_SCHEDULED: ScheduledWorkout[] = [
  {
    id: 'sched-1',
    category: 'Fitness',
    title: 'Cardio Workshop',
    subtitle: 'Strengthens your muscles',
    dateRange: '12-17 Jan',
    image: ASSETS.workoutGym,
    imageClass: 'object-left',
    duration: '45 min',
    instructor: 'Coach Elena',
    completed: false,
    calendarDay: 17,
  },
  {
    id: 'sched-2',
    category: 'Fitness',
    title: 'Cardio Workshop',
    subtitle: 'Strengthens your muscles',
    dateRange: '22-27 Jan',
    image: ASSETS.workoutGym,
    imageClass: 'object-right',
    duration: '50 min',
    instructor: 'Coach Marcus',
    completed: false,
    calendarDay: 23,
  },
  {
    id: 'sched-3',
    category: 'Fitness',
    title: 'Body Weight Workout',
    subtitle: 'Strengthens your muscles',
    dateRange: '01-10 Feb',
    image: ASSETS.workoutGym,
    imageClass: 'object-center grayscale contrast-125',
    duration: '40 min',
    instructor: 'Coach Devon',
    completed: false,
    calendarDay: 25,
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'n1',
    title: 'Daily step goal 64% reached — 9,886 steps logged',
    time: '12m ago',
    read: false,
    accent: 'green',
  },
  {
    id: 'n2',
    title: 'Cardio Workshop starts on 12 Jan at 07:30 AM',
    time: '1h ago',
    read: false,
    accent: 'orange',
  },
  {
    id: 'n3',
    title: 'Heart rate recovery stayed optimal at 104 bpm/day',
    time: '3h ago',
    read: true,
    accent: 'pink',
  },
  {
    id: 'n4',
    title: 'Sleep target exceeded: 8.5 hrs restful sleep',
    time: 'Yesterday',
    read: true,
    accent: 'blue',
  },
];

export const WEEKLY_ANALYTICS = [
  { day: 'Mon', calories: 1310, steps: 8940, sleep: 7.6, hr: 98 },
  { day: 'Tue', calories: 1520, steps: 11200, sleep: 8.1, hr: 108 },
  { day: 'Wed', calories: 1240, steps: 8120, sleep: 7.9, hr: 96 },
  { day: 'Thu', calories: 1610, steps: 12450, sleep: 8.3, hr: 112 },
  { day: 'Fri', calories: 1390, steps: 9410, sleep: 7.4, hr: 101 },
  { day: 'Sat', calories: 1740, steps: 13820, sleep: 8.8, hr: 115 },
  { day: 'Sun', calories: 1428, steps: 9886, sleep: 8.5, hr: 104 },
];

export const COMMUNITY_MEMBERS = [
  { id: 'c1', name: 'Sam Lionel', handle: '@tsworks', km: 328, streak: 14, badge: 'Resistance Run', isSelf: true },
  { id: 'c2', name: 'Maya Chen', handle: '@mayafit', km: 312, streak: 19, badge: 'Cardio Lead', isSelf: false },
  { id: 'c3', name: 'Jordan Brooks', handle: '@jbrooks', km: 289, streak: 11, badge: 'HIIT Crew', isSelf: false },
  { id: 'c4', name: 'Nadia Patel', handle: '@nadiaruns', km: 264, streak: 9, badge: 'Endurance', isSelf: false },
];
