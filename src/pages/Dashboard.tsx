import { motion } from 'framer-motion';
import { useAthleteStore } from '@/store/athlete';
import { useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import {
  Dumbbell, UtensilsCrossed, Flame, Droplets, Footprints,
  Target, TrendingUp, Calendar, Award, Heart, Zap, User, LogOut, Pill, Shield
} from 'lucide-react';
import DashboardCard from '@/components/dashboard/DashboardCard';
import ProgressRing from '@/components/dashboard/ProgressRing';
import ChecklistSection from '@/components/dashboard/ChecklistSection';
import QuickWorkout from '@/components/dashboard/QuickWorkout';
import QuickDiet from '@/components/dashboard/QuickDiet';
import ProgressionTracker from '@/components/dashboard/ProgressionTracker';
import SupplementsRecommendation from '@/components/dashboard/SupplementsRecommendation';
import ProAthleteSection from '@/components/dashboard/ProAthleteSection';
import AnimatedIcon from '@/components/dashboard/AnimatedIcon';
import AiInsights from '@/components/dashboard/AiInsights';
import MobileNav from '@/components/dashboard/MobileNav';

export default function Dashboard() {
  const navigate = useNavigate();
  const { isOnboarded, profile, level, streak, consistencyScore, readinessScore, todayCheckIn } = useAthleteStore();

  useEffect(() => {
    if (!isOnboarded) navigate('/');
  }, [isOnboarded, navigate]);

  const displayName = profile.displayName || profile.name || 'Athlete';
  const avatar = profile.avatarStyle?.split(' ')[0] ?? '🔥';
  const goal = profile.goal?.replace(/_/g, ' ') ?? 'General Fitness';

  const checkItems = ['workoutDone', 'proteinHit', 'waterHit', 'caloriesAligned', 'stepsCompleted', 'dietFollowed'] as const;
  const completed = checkItems.filter((k) => todayCheckIn[k]).length;
  const totalChecks = checkItems.length;
  const completionPct = Math.round((completed / totalChecks) * 100);

  const calorieTarget = Math.round((profile.weight ?? 70) * 30);
  const proteinTarget = Math.round((profile.weight ?? 70) * 1.8);
  const waterTarget = profile.waterIntake ?? 3;

  const eventDaysLeft = profile.eventDate
    ? Math.max(0, Math.ceil((new Date(profile.eventDate).getTime() - Date.now()) / 86400000))
    : null;

  const isProMode = profile.isProAthlete || profile.preparingForEvent;

  return (
    <div className="min-h-screen mavr-gradient-bg">
      {/* Animated grid */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(var(--primary)/0.4) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)/0.4) 1px, transparent 1px)`,
        backgroundSize: '40px 40px',
      }} />

      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/20"
            animate={{ y: [0, -200, 0], x: [0, Math.sin(i) * 50, 0], opacity: [0, 0.6, 0] }}
            transition={{ duration: 6 + i * 2, repeat: Infinity, delay: i * 1.5 }}
            style={{ left: `${15 + i * 15}%`, top: `${60 + i * 5}%` }}
          />
        ))}
      </div>

      <div className="relative z-10 flex">
        {/* Sidebar */}
        <aside className="hidden lg:block w-72 min-h-screen sticky top-0 border-r border-border bg-card/50 backdrop-blur-sm p-5 overflow-y-auto">
          <div className="flex items-center gap-2 mb-6">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center"
            >
              <Zap className="w-4 h-4 text-primary" />
            </motion.div>
            <span className="font-display font-bold text-sm tracking-wider">MAVR</span>
          </div>

          <ProgressionTracker />

          <div className="mt-6 space-y-1">
            <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-display mb-2">Quick Access</p>
            {[
              { icon: Dumbbell, label: 'Workout', animation: 'bounce' as const },
              { icon: UtensilsCrossed, label: 'Diet Plan', animation: 'shake' as const },
              { icon: Pill, label: 'Supplements', animation: 'pulse' as const },
              { icon: User, label: 'Profile', animation: 'glow' as const, onClick: () => navigate('/profile') },
            ].map((item) => (
              <button
                key={item.label}
                onClick={item.onClick}
                className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary/50 transition-colors text-left group"
              >
                <AnimatedIcon icon={item.icon} animation={item.animation} size={16} className="group-hover:text-primary" />
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{item.label}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main */}
        <main className="flex-1 max-w-4xl mx-auto px-4 pb-8">
          {/* Header */}
          <header className="flex items-center justify-between py-5 relative">
            <div className="flex items-center gap-3">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-11 h-11 rounded-full bg-primary/20 border-2 border-primary/30 flex items-center justify-center text-xl mavr-glow-sm cursor-pointer"
                onClick={() => navigate('/profile')}
              >
                {avatar}
              </motion.div>
              <div>
                <p className="font-display font-bold text-sm">{displayName}</p>
                <p className="text-xs text-primary font-display capitalize">{level} · {goal}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="hidden lg:flex items-center gap-2">
                <AnimatedIcon icon={User} animation="glow" size={16} onClick={() => navigate('/profile')} className="w-9 h-9 rounded-lg border border-border hover:border-primary/30 transition-colors" />
                <AnimatedIcon icon={LogOut} animation="glow" size={16} onClick={() => { useAthleteStore.setState({ isOnboarded: false }); navigate('/'); }} className="w-9 h-9 rounded-lg border border-border hover:border-destructive/30 transition-colors" />
              </div>
              <MobileNav />
            </div>
          </header>

          {/* Today's Status */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
            <div className="flex items-center gap-3">
              <h2 className="font-display text-2xl font-bold">Today's Mission</h2>
              {completionPct === 100 && (
                <motion.span animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 1, repeat: Infinity }} className="text-2xl">🏆</motion.span>
              )}
            </div>
            <p className="text-muted-foreground text-sm">
              {completionPct === 100 ? 'All targets hit. Beast mode.' : `${completed}/${totalChecks} targets completed. Keep pushing.`}
            </p>
          </motion.div>

          {/* Quick Stats */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            <DashboardCard icon={Heart} label="Readiness" value={`${readinessScore}%`} color="text-mavr-success" delay={0} />
            <DashboardCard icon={Flame} label="Streak" value={`${streak} days`} color="text-primary" delay={0.05} />
            <DashboardCard icon={TrendingUp} label="Consistency" value={`${consistencyScore}%`} color="text-mavr-warning" delay={0.1} />
            <DashboardCard icon={Award} label="Level" value={level} color="text-primary" delay={0.15} />
          </motion.div>

          {/* AI Insights */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="mb-6">
            <AiInsights
              level={level}
              goal={goal}
              readiness={readinessScore}
              streak={streak}
              weight={profile.weight}
              targetWeight={profile.targetWeight}
              dietPref={profile.dietPreference}
              todayWorkoutDone={!!todayCheckIn.workoutDone}
              todayProteinHit={!!todayCheckIn.proteinHit}
            />
          </motion.div>

          {/* Progress Rings */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mavr-card p-5 mb-6">
            <h3 className="font-display font-semibold text-sm mb-4 text-muted-foreground uppercase tracking-wider">Daily Progress</h3>
            <div className="flex justify-around flex-wrap gap-4">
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
                  <AnimatedIcon icon={Calendar} animation="pulse" color="text-primary" size={20} />
                  <div>
                    <p className="font-display font-bold text-sm">{profile.eventType ?? 'Event'}</p>
                    <p className="text-xs text-muted-foreground">Event Mode Active</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-display text-2xl font-bold text-primary mavr-glow-text">{eventDaysLeft}</p>
                  <p className="text-xs text-muted-foreground">days left</p>
                </div>
              </div>
            </motion.div>
          )}

          {/* Pro Athlete Section */}
          {isProMode && (
            <motion.div id="pro-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.27 }} className="mb-6">
              <ProAthleteSection />
            </motion.div>
          )}

          {/* Workout & Diet */}
          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <motion.div id="workout-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
              <QuickWorkout level={level} goal={goal} environment={profile.environment ?? 'gym'} />
            </motion.div>
            <motion.div id="diet-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
              <QuickDiet calorieTarget={calorieTarget} proteinTarget={proteinTarget} dietPref={profile.dietPreference ?? 'non_veg'} budget={profile.budgetLevel ?? 'medium'} />
            </motion.div>
          </div>

          {/* Supplements */}
          <motion.div id="supplements-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.37 }} className="mb-6">
            <SupplementsRecommendation
              goal={profile.goal ?? 'general_fitness'}
              dietPref={profile.dietPreference ?? 'non_veg'}
              budget={profile.budgetLevel ?? 'medium'}
              weight={profile.weight ?? 70}
              level={level}
            />
          </motion.div>

          {/* Daily Checklist */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <ChecklistSection />
          </motion.div>

          {/* Mobile Progression Tracker */}
          <motion.div id="progress-section" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="lg:hidden mavr-card p-5 mt-6">
            <ProgressionTracker />
          </motion.div>

          {/* Body Metrics */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mavr-card p-5 mt-6">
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
        </main>
      </div>
    </div>
  );
}
