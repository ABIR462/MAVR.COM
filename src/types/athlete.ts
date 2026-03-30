export type AthleteLevel = 'beginner' | 'intermediate' | 'advanced' | 'professional';
export type Goal = 'fat_loss' | 'muscle_gain' | 'recomposition' | 'strength' | 'athletic_performance' | 'event_preparation' | 'general_fitness';
export type DietPreference = 'vegetarian' | 'eggetarian' | 'non_veg' | 'jain' | 'other';
export type TrainingEnvironment = 'gym' | 'home' | 'hybrid';
export type BudgetLevel = 'low' | 'medium' | 'high';
export type BodywearStage = 'start_fit' | 'build_fit' | 'peak_fit';

export interface OnboardingData {
  // Step 1
  name: string;
  age: number;
  gender?: string;
  // Step 2
  height: number;
  weight: number;
  targetWeight: number;
  bodyType?: string;
  // Step 3
  goal: Goal;
  // Step 4
  level: AthleteLevel;
  trainingAge: number;
  workoutFrequency: number;
  preferredDays: string[];
  environment: TrainingEnvironment;
  equipment: string[];
  weakMuscles: string[];
  // Step 5
  sleepHours: number;
  stressLevel: number;
  waterIntake: number;
  activityLevel: string;
  dailySteps: number;
  // Step 6
  dietPreference: DietPreference;
  mealFrequency: number;
  budgetLevel: BudgetLevel;
  allergies: string[];
  dislikes: string[];
  supplements: string[];
  // Step 7
  preparingForEvent: boolean;
  eventType?: string;
  eventDate?: string;
  currentPhase?: string;
  isProAthlete: boolean;
  // Step 8
  avatarStyle: string;
  displayName: string;
}

export interface DailyCheckIn {
  date: string;
  weight?: number;
  sleep?: number;
  soreness?: number;
  mood?: number;
  energy?: number;
  workoutDone: boolean;
  proteinHit: boolean;
  waterHit: boolean;
  caloriesAligned: boolean;
  stepsCompleted: boolean;
  cardioDone: boolean;
  dietFollowed: boolean;
  notes?: string;
}

export interface AthleteProfile {
  onboarding: OnboardingData;
  level: AthleteLevel;
  streak: number;
  consistencyScore: number;
  readinessScore: number;
  bodywearStage: BodywearStage;
  currentPhase: string;
}
