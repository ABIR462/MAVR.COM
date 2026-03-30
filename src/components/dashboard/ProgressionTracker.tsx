import { motion } from 'framer-motion';
import { TrendingUp, Flame, Droplets, Dumbbell, Scale, Heart, Zap, ChevronRight } from 'lucide-react';
import { useAthleteStore } from '@/store/athlete';

interface MetricBar {
  label: string;
  value: number;
  max: number;
  color: string;
  icon: React.ElementType;
}

export default function ProgressionTracker() {
  const { streak, consistencyScore, readinessScore, profile, todayCheckIn } = useAthleteStore();

  const checkItems = ['workoutDone', 'proteinHit', 'waterHit', 'caloriesAligned', 'stepsCompleted', 'dietFollowed'] as const;
  const completed = checkItems.filter((k) => todayCheckIn[k]).length;
  const todayPct = Math.round((completed / checkItems.length) * 100);

  const metrics: MetricBar[] = [
    { label: 'Today', value: todayPct, max: 100, color: 'bg-primary', icon: Zap },
    { label: 'Consistency', value: consistencyScore, max: 100, color: 'bg-mavr-warning', icon: TrendingUp },
    { label: 'Readiness', value: readinessScore, max: 100, color: 'bg-mavr-success', icon: Heart },
    { label: 'Streak', value: Math.min(streak, 30), max: 30, color: 'bg-primary', icon: Flame },
  ];

  // Weekly mock data
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const weekData = [85, 70, 90, 60, 0, 0, 0]; // simulated

  const weightDiff = profile.weight && profile.targetWeight ? profile.weight - profile.targetWeight : null;

  return (
    <div className="space-y-4">
      {/* Progress header */}
      <div className="flex items-center gap-2">
        <motion.div
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <TrendingUp className="w-5 h-5 text-primary" />
        </motion.div>
        <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">Progression</h3>
      </div>

      {/* Metric Bars */}
      <div className="space-y-3">
        {metrics.map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <m.icon className="w-3.5 h-3.5 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">{m.label}</span>
              </div>
              <span className="text-xs font-display font-bold">{m.value}{m.label !== 'Streak' ? '%' : `/${m.max}d`}</span>
            </div>
            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${m.color}`}
                initial={{ width: 0 }}
                animate={{ width: `${(m.value / m.max) * 100}%` }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Weekly Heatmap */}
      <div className="mavr-card p-3 mt-2">
        <p className="text-[10px] text-muted-foreground uppercase tracking-wider mb-2 font-display">This Week</p>
        <div className="flex gap-1.5">
          {weekDays.map((d, i) => {
            const val = weekData[i];
            const opacity = val === 0 ? 0.1 : val < 50 ? 0.3 : val < 80 ? 0.6 : 1;
            return (
              <div key={i} className="flex-1 text-center">
                <div
                  className="h-6 rounded-sm bg-primary mb-1 transition-all"
                  style={{ opacity }}
                />
                <span className="text-[9px] text-muted-foreground">{d}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weight Progress */}
      {weightDiff !== null && (
        <div className="mavr-card p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Scale className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">Weight Goal</span>
            </div>
            <span className={`text-xs font-display font-bold ${weightDiff <= 0 ? 'text-mavr-success' : 'text-primary'}`}>
              {weightDiff <= 0 ? '✓ On target' : `${Math.abs(weightDiff)} kg to go`}
            </span>
          </div>
          <div className="flex items-center gap-2 mt-2 text-xs">
            <span className="text-muted-foreground">{profile.weight} kg</span>
            <div className="flex-1 h-1 bg-secondary rounded-full relative">
              <motion.div
                className="absolute top-0 left-0 h-full bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={{ width: weightDiff <= 0 ? '100%' : `${Math.max(10, 100 - (weightDiff / (profile.weight ?? 1)) * 100)}%` }}
                transition={{ duration: 1 }}
              />
            </div>
            <span className="text-muted-foreground">{profile.targetWeight} kg</span>
          </div>
        </div>
      )}
    </div>
  );
}
