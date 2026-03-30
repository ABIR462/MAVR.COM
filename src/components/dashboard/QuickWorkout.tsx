import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dumbbell, Clock, Repeat, ChevronDown, ChevronUp, Zap, Timer, Weight, ArrowRightLeft, Flame } from 'lucide-react';

interface Props {
  level: string;
  goal: string;
  environment: string;
}

interface Exercise {
  name: string;
  sets: string;
  reps: string;
  rest: string;
  intensity: string;
  weight: string;
  machine: string;
  substitute: string;
  notes?: string;
}

interface WorkoutPlan {
  warmup: { name: string; duration: string }[];
  exercises: Exercise[];
  cooldown: string;
  totalTime: string;
}

const workoutPlans: Record<string, WorkoutPlan> = {
  beginner: {
    warmup: [
      { name: 'Arm Circles', duration: '30s each direction' },
      { name: 'Bodyweight Squats', duration: '15 reps' },
      { name: 'Jumping Jacks', duration: '1 min' },
      { name: 'Hip Circles', duration: '30s each side' },
    ],
    exercises: [
      { name: 'Goblet Squats', sets: '3', reps: '12', rest: '90s', intensity: 'Moderate', weight: '8-12 kg DB', machine: 'Dumbbell', substitute: 'Bodyweight Squats or Leg Press', notes: 'Keep chest up, push through heels' },
      { name: 'Flat Dumbbell Press', sets: '3', reps: '10', rest: '90s', intensity: 'Moderate', weight: '8-14 kg each', machine: 'Dumbbells / Flat Bench', substitute: 'Push-ups (3×15) or Machine Chest Press', notes: 'Control the descent, squeeze at top' },
      { name: 'Lat Pulldown', sets: '3', reps: '12', rest: '75s', intensity: 'Moderate', weight: '25-35 kg', machine: 'Cable Lat Pulldown Machine', substitute: 'Assisted Pull-ups or Resistance Band Pulldown', notes: 'Pull to upper chest, squeeze lats' },
      { name: 'Seated Dumbbell Row', sets: '3', reps: '10', rest: '75s', intensity: 'Moderate', weight: '10-14 kg each', machine: 'Dumbbells / Bench', substitute: 'Cable Row or T-Bar Row Machine', notes: 'Retract shoulder blades at top' },
      { name: 'Plank Hold', sets: '3', reps: '30-45s', rest: '60s', intensity: 'Low', weight: 'Bodyweight', machine: 'None', substitute: 'Dead Bug (3×10 each side)' },
    ],
    cooldown: '5 min light stretching — quads, hamstrings, chest, lats, shoulders (30s each)',
    totalTime: '45-50 min',
  },
  intermediate: {
    warmup: [
      { name: 'Jump Rope', duration: '2 min' },
      { name: 'Band Pull-aparts', duration: '15 reps' },
      { name: 'Bodyweight Lunges', duration: '10 each leg' },
      { name: 'Cat-Cow Stretch', duration: '1 min' },
    ],
    exercises: [
      { name: 'Barbell Back Squat', sets: '4', reps: '8', rest: '120s', intensity: 'High', weight: '60-80 kg', machine: 'Squat Rack + Barbell', substitute: 'Smith Machine Squat or Hack Squat', notes: 'Hit parallel depth, brace core tightly' },
      { name: 'Barbell Bench Press', sets: '4', reps: '8', rest: '120s', intensity: 'High', weight: '50-70 kg', machine: 'Flat Bench + Barbell', substitute: 'Dumbbell Bench Press or Machine Press' },
      { name: 'Barbell Bent-Over Row', sets: '4', reps: '8', rest: '90s', intensity: 'High', weight: '50-65 kg', machine: 'Barbell', substitute: 'Cable Row or Dumbbell Row', notes: '45° torso angle, no momentum' },
      { name: 'Standing Overhead Press', sets: '3', reps: '10', rest: '90s', intensity: 'Moderate-High', weight: '30-40 kg', machine: 'Barbell', substitute: 'Seated DB Press or Machine Shoulder Press' },
      { name: 'Romanian Deadlift', sets: '3', reps: '10', rest: '90s', intensity: 'Moderate-High', weight: '50-70 kg', machine: 'Barbell', substitute: 'Dumbbell RDL or Cable Pull-through', notes: 'Feel hamstring stretch, hinge at hips' },
    ],
    cooldown: '5-7 min dynamic stretching + foam rolling quads, glutes, thoracic spine',
    totalTime: '55-65 min',
  },
  advanced: {
    warmup: [
      { name: 'Rowing Machine', duration: '3 min easy' },
      { name: 'Face Pulls (light)', duration: '15 reps' },
      { name: 'Leg Swings', duration: '10 each direction' },
      { name: 'Empty Bar Squats', duration: '10 reps' },
    ],
    exercises: [
      { name: 'Back Squat (Progressive)', sets: '5', reps: '5', rest: '180s', intensity: 'Very High', weight: '85-100+ kg', machine: 'Power Rack + Barbell', substitute: 'Front Squat or Belt Squat', notes: 'RPE 8-9, last 2 sets near failure' },
      { name: 'Incline Barbell Bench', sets: '4', reps: '6', rest: '150s', intensity: 'Very High', weight: '60-80 kg', machine: 'Incline Bench + Barbell', substitute: 'Incline DB Press or Machine Incline' },
      { name: 'Weighted Pull-ups', sets: '4', reps: '6', rest: '150s', intensity: 'Very High', weight: '+10-20 kg plate', machine: 'Pull-up Bar + Dip Belt', substitute: 'Heavy Lat Pulldown or Cable Pullover', notes: 'Full ROM, chin above bar' },
      { name: 'Barbell Hip Thrust', sets: '4', reps: '8', rest: '120s', intensity: 'High', weight: '80-120 kg', machine: 'Bench + Barbell + Pad', substitute: 'Cable Pull-through or GHD Back Extension' },
      { name: 'Face Pulls + Band Pull-aparts', sets: '3', reps: '15+15', rest: '60s', intensity: 'Low-Moderate', weight: '15-20 kg cable', machine: 'Cable Machine + Band', substitute: 'Reverse Flyes with Dumbbells', notes: 'Prehab — never skip' },
    ],
    cooldown: '7-10 min mobility: hip flexor stretch, pigeon pose, thoracic spine rotation, shoulder dislocates',
    totalTime: '65-75 min',
  },
  professional: [
    // same format
  ] as unknown as WorkoutPlan,
};

// Professional plan as separate object
const proPlan: WorkoutPlan = {
  warmup: [
    { name: 'Assault Bike', duration: '3 min progressive' },
    { name: 'Banded Glute Activation', duration: '2 sets × 15' },
    { name: 'Warm-up Sets (50-70% 1RM)', duration: '2-3 sets' },
    { name: 'CNS Activation Jumps', duration: '3 box jumps' },
  ],
  exercises: [
    { name: 'Competition Back Squat', sets: '5', reps: '3', rest: '240s', intensity: 'Maximal (RPE 9)', weight: '120-160+ kg', machine: 'Competition Power Rack', substitute: 'Safety Bar Squat or Belt Squat', notes: 'Competition standard depth, pause if needed' },
    { name: 'Paused Bench Press', sets: '4', reps: '4', rest: '180s', intensity: 'Very High (RPE 8.5)', weight: '85-110+ kg', machine: 'Competition Bench', substitute: 'Spoto Press or Floor Press', notes: '2-sec pause on chest, explosive press' },
    { name: 'Deficit Deadlift', sets: '4', reps: '5', rest: '180s', intensity: 'Very High', weight: '120-150+ kg', machine: 'Barbell + 2-inch Deficit', substitute: 'Block Pulls or Conventional Deadlift', notes: 'Build power off the floor' },
    { name: 'Snatch Grip Romanian DL', sets: '3', reps: '8', rest: '120s', intensity: 'Moderate-High', weight: '70-90 kg', machine: 'Barbell (wide grip)', substitute: 'GHD Raise or Pendlay Row', notes: 'Maintain upper back tightness' },
    { name: 'Weighted Ab Rollouts', sets: '3', reps: '12', rest: '90s', intensity: 'Moderate', weight: '+5-10 kg plate', machine: 'Ab Wheel', substitute: 'Cable Crunch or Hanging Leg Raise' },
  ],
  cooldown: '10 min: foam roll, lacrosse ball work on traps & glutes, hip flexor stretch, nerve flossing',
  totalTime: '75-90 min',
};

export default function QuickWorkout({ level, goal, environment }: Props) {
  const plan: WorkoutPlan = level === 'professional' ? proPlan : (workoutPlans[level] || workoutPlans.beginner);
  const [expanded, setExpanded] = useState<number | null>(null);
  const [showWarmup, setShowWarmup] = useState(false);

  return (
    <div className="mavr-card p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Dumbbell className="w-5 h-5 text-primary" />
          <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">Today's Workout</h3>
        </div>
        <span className="text-[10px] text-muted-foreground flex items-center gap-1">
          <Timer className="w-3 h-3" />{plan.totalTime}
        </span>
      </div>

      {/* Warmup toggle */}
      <button
        onClick={() => setShowWarmup(!showWarmup)}
        className="w-full flex items-center justify-between p-2.5 rounded-lg bg-mavr-warning/5 border border-mavr-warning/20 mb-3 text-left"
      >
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-mavr-warning" />
          <span className="text-xs font-display font-semibold text-mavr-warning uppercase tracking-wider">Warm-up ({plan.warmup.length} exercises)</span>
        </div>
        {showWarmup ? <ChevronUp className="w-3.5 h-3.5 text-mavr-warning" /> : <ChevronDown className="w-3.5 h-3.5 text-mavr-warning" />}
      </button>
      <AnimatePresence>
        {showWarmup && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mb-3"
          >
            <div className="space-y-1.5 pb-2">
              {plan.warmup.map((w, i) => (
                <div key={i} className="flex items-center justify-between px-2 py-1.5 text-xs">
                  <span className="text-foreground/80">{w.name}</span>
                  <span className="text-muted-foreground font-mono text-[10px]">{w.duration}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exercises */}
      <div className="space-y-1">
        {plan.exercises.map((ex, i) => (
          <div key={i} className="border border-border/30 rounded-lg overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === i ? null : i)}
              className="w-full flex items-center justify-between p-3 hover:bg-secondary/30 transition-colors text-left"
            >
              <div className="flex-1 min-w-0">
                <span className="text-sm font-medium">{ex.name}</span>
                <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                  <span className="flex items-center gap-1"><Repeat className="w-3 h-3" />{ex.sets}×{ex.reps}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{ex.rest}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-[10px] px-1.5 py-0.5 rounded font-display hidden sm:inline-block ${
                  ex.intensity.includes('Maximal') || ex.intensity.includes('Very High') ? 'bg-primary/10 text-primary' :
                  ex.intensity.includes('High') ? 'bg-mavr-warning/10 text-mavr-warning' :
                  'bg-mavr-success/10 text-mavr-success'
                }`}>
                  {ex.intensity}
                </span>
                {expanded === i ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </div>
            </button>

            <AnimatePresence>
              {expanded === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-3 pb-3 space-y-2 border-t border-border/30 pt-2">
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="flex items-center gap-1.5">
                        <Weight className="w-3 h-3 text-primary" />
                        <span className="text-muted-foreground">Weight:</span>
                        <span className="text-foreground/80 font-medium">{ex.weight}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Zap className="w-3 h-3 text-mavr-warning" />
                        <span className="text-muted-foreground">Intensity:</span>
                        <span className="text-foreground/80 font-medium">{ex.intensity}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Dumbbell className="w-3 h-3 text-muted-foreground" />
                        <span className="text-muted-foreground">Equipment:</span>
                        <span className="text-foreground/80 font-medium">{ex.machine}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Timer className="w-3 h-3 text-muted-foreground" />
                        <span className="text-muted-foreground">Rest:</span>
                        <span className="text-foreground/80 font-medium">{ex.rest}</span>
                      </div>
                    </div>
                    {ex.notes && (
                      <p className="text-[10px] text-mavr-warning/80 italic">💡 {ex.notes}</p>
                    )}
                    <div className="bg-secondary/50 rounded-lg p-2 flex items-start gap-2">
                      <ArrowRightLeft className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[10px] text-primary font-display uppercase tracking-wider">Substitute</p>
                        <p className="text-xs text-foreground/70">{ex.substitute}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      {/* Cooldown */}
      <div className="mt-3 p-2.5 rounded-lg bg-secondary/30 border border-border/30">
        <p className="text-[10px] text-mavr-success font-display uppercase tracking-wider mb-1">Cool-down</p>
        <p className="text-xs text-foreground/70">{plan.cooldown}</p>
      </div>

      <p className="text-xs text-muted-foreground mt-3 capitalize">{environment} · {goal} · {level}</p>
    </div>
  );
}
