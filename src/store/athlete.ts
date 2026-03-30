import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { OnboardingData, AthleteLevel, DailyCheckIn, BodywearStage } from '@/types/athlete';

interface AthleteState {
  isOnboarded: boolean;
  profile: Partial<OnboardingData>;
  level: AthleteLevel;
  streak: number;
  consistencyScore: number;
  readinessScore: number;
  bodywearStage: BodywearStage;
  todayCheckIn: Partial<DailyCheckIn>;
  completeOnboarding: (data: OnboardingData) => void;
  updateCheckIn: (partial: Partial<DailyCheckIn>) => void;
  toggleCheckItem: (key: keyof DailyCheckIn) => void;
}

function classifyLevel(data: Partial<OnboardingData>): AthleteLevel {
  const ta = data.trainingAge ?? 0;
  const freq = data.workoutFrequency ?? 0;
  if (data.isProAthlete) return 'professional';
  if (ta >= 5 && freq >= 5) return 'advanced';
  if (ta >= 2 && freq >= 3) return 'intermediate';
  return 'beginner';
}

export const useAthleteStore = create<AthleteState>()(
  persist(
    (set) => ({
      isOnboarded: false,
      profile: {},
      level: 'beginner',
      streak: 0,
      consistencyScore: 0,
      readinessScore: 75,
      bodywearStage: 'start_fit',
      todayCheckIn: { workoutDone: false, proteinHit: false, waterHit: false, caloriesAligned: false, stepsCompleted: false, cardioDone: false, dietFollowed: false },
      completeOnboarding: (data) => set({
        isOnboarded: true,
        profile: data,
        level: classifyLevel(data),
        streak: 0,
        consistencyScore: 0,
        readinessScore: 75,
      }),
      updateCheckIn: (partial) => set((s) => ({ todayCheckIn: { ...s.todayCheckIn, ...partial } })),
      toggleCheckItem: (key) => set((s) => ({
        todayCheckIn: { ...s.todayCheckIn, [key]: !s.todayCheckIn[key] },
      })),
    }),
    { name: 'mavr-athlete' }
  )
);
