import { create } from 'zustand';
import type { OnboardingData } from '@/types/athlete';

interface OnboardingState {
  step: number;
  data: Partial<OnboardingData>;
  setStep: (step: number) => void;
  nextStep: () => void;
  prevStep: () => void;
  updateData: (partial: Partial<OnboardingData>) => void;
  reset: () => void;
}

export const TOTAL_STEPS = 8;

export const useOnboardingStore = create<OnboardingState>((set) => ({
  step: 1,
  data: {},
  setStep: (step) => set({ step }),
  nextStep: () => set((s) => ({ step: Math.min(s.step + 1, TOTAL_STEPS) })),
  prevStep: () => set((s) => ({ step: Math.max(s.step - 1, 1) })),
  updateData: (partial) => set((s) => ({ data: { ...s.data, ...partial } })),
  reset: () => set({ step: 1, data: {} }),
}));
