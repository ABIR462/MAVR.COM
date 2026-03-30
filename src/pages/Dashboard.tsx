import { motion } from 'framer-motion';
import { useAthleteStore } from '@/store/athlete';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import {
  Dumbbell, UtensilsCrossed, Flame, Droplets, Footprints, Moon,
  Target, TrendingUp, Calendar, Award, Heart, Zap, CheckCircle2, User, LogOut
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import DashboardCard from '@/components/dashboard/DashboardCard';
import ProgressRing from '@/components/dashboard/ProgressRing';
import ChecklistSection from '@/components/dashboard/ChecklistSection';
import QuickWorkout from '@/components/dashboard/QuickWorkout';
import QuickDiet from '@/components/dashboard/QuickDiet';

export default function Dashboard() {
  const navigate = useNavigate();
  const { isOnboarded, profile, level, streak, consistencyScore, readinessScore, todayCheckIn } = useAthleteStore();

  useEffect(() => {
    if (!isOnboarded) navigate('/');
  }, [isOnboarded, navigate]);

  const displayName = profile.displayName || profile.name || 'Athlete';
  const avatar = profile.avatarStyle?.split(' ')[0] ?? '🔥';
  const goal = profile.goal?.replace(/_/g, ' ') ?? 'General Fitness';

  // Calculate check-in completion
  const checkItems = ['workoutDone', 'proteinHit', 'waterHit', 'caloriesAligned', 'stepsCompleted', 'dietFollowed'] as const;
  const completed = checkItems.filter((k) => todayCheckIn[k]).length;
  const totalChecks = checkItems.length;
  const completionPct = Math.round((completed / totalChecks) * 100);

  // Simulate calorie/protein/water targets
  const calorieTarget = Math.round((profile.weight ?? 70) * 30);
  const proteinTarget = Math.round((profile.weight ?? 70) * 1.8);
  const waterTarget = profile.waterIntake ?? 3;

  // Event countdown
  const eventDaysLeft = profile.eventDate
    ? Math.max(0, Math.ceil((new Date(profile.eventDate).getTime() - Date.now()) / 86400000))
    : null;

  return (
    <div className="min-h-screen mavr-gradient-bg">
      {/* Subtle animated grid background */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.02]" style={{
        backgroundImage: `linear-gradient(hsl(var(--primary)/0.4) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)/0.4) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="relative z-10 max-w-4xl mx-auto px-4 pb-8">
        {/* Header */}
        <header className="flex items-center justify-between py-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-lg">
              {avatar}
            </div>
            <div>
              <p className="font-display font-bold text-sm">{displayName}</p>
              <p className="text-xs text-primary font-display capitalize">{level} · {goal}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="mavr-ghost" size="icon" onClick={() => navigate('/profile')}>
              <User className="w-4 h-4" />
            </Button>
            <Button variant="mavr-ghost" size="icon" onClick={() => { useAthleteStore.setState({ isOnboarded: false }); navigate('/'); }}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </header>

        {/* Today's Status */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h2 className="font-display text-2xl font-bold mb-1">
            Today's Mission
          </h2>
          <p className="text-muted-foreground text-sm">
            {completionPct === 100 ? '🏆 All targets hit. You're a machine.' : `${completed}/${totalChecks} targets completed. Keep pushing.`}
          </p>
        </motion.div>

        {/* Quick Stats Row */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
          <DashboardCard icon={Heart} label="Readiness" value={`${readinessScore}%`} color="text-mavr-success" delay={0} />
          <DashboardCard icon={Flame} label="Streak" value={`${streak} days`} color="text-primary" delay={0.05} />
          <DashboardCard icon={TrendingUp} label="Consistency" value={`${consistencyScore}%`} color="text-mavr-warning" delay={0.1} />
          <DashboardCard icon={Award} label="Level" value={level} color="text-primary" delay={0.15} />
        </motion.div>

        {/* Progress Rings */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mavr-card p-5 mb-6">
          <h3 className="font-display font-semibold text-sm mb-4 text-muted-foreground uppercase tracking-wider">Daily Progress</h3>
          <div className="flex justify-around">
            <ProgressRing label="Calories" current={todayCheckIn.caloriesAligned ? calorieTarget : Math.round(calorieTarget * 0.4)} target={calorieTarget} unit="kcal" color="hsl(var(--primary))" icon={Flame} />
            <ProgressRing label="Protein" current={todayCheckIn.proteinHit ? proteinTarget : Math.round(proteinTarget * 0.5)} target={proteinTarget} unit="g" color="hsl(var(--mavr-warning))" icon={Target} />
            <ProgressRing label="Water" current={todayCheckIn.waterHit ? waterTarget : Math.round(waterTarget * 0.6 * 10) / 10} target={waterTarget} unit="L" color="hsl(38, 200%, 60%)" icon={Droplets} />
            <ProgressRing label="Steps" current={todayCheckIn.stepsCompleted ? (profile.dailySteps ?? 8000) : Math.round((profile.dailySteps ?? 8000) * 0.3)} target={profile.dailySteps ?? 8000} unit="" color="hsl(var(--mavr-success))" icon={Footprints} />
          </div>
        </motion.div>

        {/* Event Countdown */}
        {eventDaysLeft !== null && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="mavr-card p-5 mb-6 border-primary/20">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Calendar className="w-5 h-5 text-primary animate-pulse-glow" />
                <div>
                  <p className="font-display font-bold text-sm">{profile.eventType ?? 'Event'}</p>
                  <p className="text-xs text-muted-foreground">Event Mode Active</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-display text-2xl font-bold text-primary">{eventDaysLeft}</p>
                <p className="text-xs text-muted-foreground">days left</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Workout & Diet Charts */}
        <div className="grid md:grid-cols-2 gap-4 mb-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <QuickWorkout level={level} goal={goal} environment={profile.environment ?? 'gym'} />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <QuickDiet calorieTarget={calorieTarget} proteinTarget={proteinTarget} dietPref={profile.dietPreference ?? 'non_veg'} budget={profile.budgetLevel ?? 'medium'} />
          </motion.div>
        </div>

        {/* Daily Checklist */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          <ChecklistSection />
        </motion.div>

        {/* Body Metrics Snapshot */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mavr-card p-5 mt-6">
          <h3 className="font-display font-semibold text-sm mb-3 text-muted-foreground uppercase tracking-wider">Body Snapshot</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <p className="font-display text-xl font-bold">{profile.weight ?? '--'}</p>
              <p className="text-xs text-muted-foreground">Current kg</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold">{profile.targetWeight ?? '--'}</p>
              <p className="text-xs text-muted-foreground">Target kg</p>
            </div>
            <div>
              <p className="font-display text-xl font-bold text-primary">{profile.weight && profile.targetWeight ? Math.abs(profile.weight - profile.targetWeight) : '--'}</p>
              <p className="text-xs text-muted-foreground">To go</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
