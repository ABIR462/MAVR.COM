import { Dumbbell, Clock, Repeat } from 'lucide-react';

interface Props {
  level: string;
  goal: string;
  environment: string;
}

const sampleWorkouts: Record<string, { name: string; sets: string; reps: string }[]> = {
  beginner: [
    { name: 'Goblet Squats', sets: '3', reps: '12' },
    { name: 'Dumbbell Press', sets: '3', reps: '10' },
    { name: 'Lat Pulldown', sets: '3', reps: '12' },
    { name: 'Dumbbell Rows', sets: '3', reps: '10' },
    { name: 'Plank', sets: '3', reps: '30s' },
  ],
  intermediate: [
    { name: 'Barbell Squat', sets: '4', reps: '8' },
    { name: 'Bench Press', sets: '4', reps: '8' },
    { name: 'Barbell Row', sets: '4', reps: '8' },
    { name: 'Overhead Press', sets: '3', reps: '10' },
    { name: 'Romanian Deadlift', sets: '3', reps: '10' },
  ],
  advanced: [
    { name: 'Back Squat', sets: '5', reps: '5' },
    { name: 'Incline Bench', sets: '4', reps: '6' },
    { name: 'Weighted Pull-ups', sets: '4', reps: '6' },
    { name: 'Barbell Hip Thrust', sets: '4', reps: '8' },
    { name: 'Face Pulls', sets: '3', reps: '15' },
  ],
  professional: [
    { name: 'Competition Squat', sets: '5', reps: '3' },
    { name: 'Paused Bench', sets: '4', reps: '4' },
    { name: 'Deficit Deadlift', sets: '4', reps: '5' },
    { name: 'Snatch Grip RDL', sets: '3', reps: '8' },
    { name: 'Ab Rollouts', sets: '3', reps: '12' },
  ],
};

export default function QuickWorkout({ level, goal, environment }: Props) {
  const exercises = sampleWorkouts[level] || sampleWorkouts.beginner;

  return (
    <div className="mavr-card p-5 h-full">
      <div className="flex items-center gap-2 mb-4">
        <Dumbbell className="w-5 h-5 text-primary" />
        <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">Today's Workout</h3>
      </div>
      <div className="space-y-2">
        {exercises.map((ex, i) => (
          <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
            <span className="text-sm font-medium">{ex.name}</span>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Repeat className="w-3 h-3" />{ex.sets}</span>
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{ex.reps}</span>
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-muted-foreground mt-3 capitalize">{environment} · {goal}</p>
    </div>
  );
}
