import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Sparkles, RefreshCw, ChevronRight, TrendingUp, AlertTriangle, Zap, Moon, Droplets, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { AthleteLevel } from '@/types/athlete';

interface Props {
  level: AthleteLevel;
  goal: string;
  readiness: number;
  streak: number;
  weight?: number;
  targetWeight?: number;
  dietPref?: string;
  todayWorkoutDone: boolean;
  todayProteinHit: boolean;
  sleepHours?: number;
  waterIntake?: number;
  stressLevel?: number;
  trainingAge?: number;
  workoutFrequency?: number;
}

interface Insight {
  title: string;
  body: string;
  tags: string[];
  tip: string;
  metrics: { label: string; value: string; icon: React.ElementType; status: 'good' | 'warn' | 'alert' }[];
  warnings: string[];
  focusAreas: string[];
}

function generateInsight(props: Props): Insight {
  const { level, goal, readiness, streak, weight, targetWeight, todayWorkoutDone, todayProteinHit, dietPref, sleepHours, waterIntake, stressLevel, trainingAge, workoutFrequency } = props;
  const diff = weight && targetWeight ? weight - targetWeight : 0;
  const goalLabel = goal.replace(/_/g, ' ');
  const sleep = sleepHours ?? 7;
  const water = waterIntake ?? 3;
  const stress = stressLevel ?? 5;
  const freq = workoutFrequency ?? 4;

  let title = 'Your AI Daily Brief';
  let body = '';
  let tags: string[] = [];
  let tip = '';
  let warnings: string[] = [];
  let focusAreas: string[] = [];

  // Readiness-based analysis
  if (readiness >= 80) {
    title = '🟢 High Readiness — Push Hard Today';
    body = `Recovery metrics solid at ${readiness}%. This is a green-light day — focus on progressive overload, compound movements with intensity. `;
    if (diff > 0) body += `You're ${diff}kg from target weight. At current pace, ~${Math.ceil(diff / 0.5)} weeks to reach your goal if you maintain a 500 kcal deficit. `;
    else if (diff < 0) body += `You're ${Math.abs(diff)}kg below target — consider a slight caloric surplus to support muscle growth. `;
    else body += 'Your body composition is on track — maintain current intake and keep building. ';
    tags = ['High Intensity', goalLabel, 'Progressive Overload'];
    tip = todayProteinHit ? 'Protein adherence is strong. Time your post-workout meal within 2 hours.' : `Critical: Hit your protein target today (${Math.round((weight ?? 70) * 1.8)}g minimum) — essential for ${goalLabel}.`;
    if (streak >= 7) focusAreas.push('🔥 ' + streak + '-day streak — elite consistency');
    focusAreas.push('Compound lifts priority');
    focusAreas.push('Push volume up by 5-10%');
  } else if (readiness >= 55) {
    title = '🟡 Moderate Readiness — Smart Training Day';
    body = `Readiness at ${readiness}% — moderate recovery state. Train smart: maintain loads, focus on form quality, avoid max attempts. `;
    if (streak > 3) body += `Your ${streak}-day streak shows commitment — preserve it without overtraining. `;
    else body += 'Build consistency before ramping intensity. ';
    if (sleep < 7) body += `Sleep was ${sleep}hrs — aim for 7-8hrs tonight for better recovery. `;
    tags = ['Moderate Load', 'Recovery Focus', 'Form Priority'];
    tip = 'Add 10 min mobility work. Choose RPE 6-7 for all working sets. Consider lighter cardio instead of HIIT.';
    focusAreas.push('Maintain current weights');
    focusAreas.push('10 min mobility work');
    if (sleep < 7) focusAreas.push('Prioritize sleep tonight');
  } else {
    title = '🔴 Low Readiness — Active Recovery Day';
    body = `Readiness at ${readiness}% — your body needs recovery. Skip heavy training. Focus on light stretching, walking, or yoga. Hydrate well and aim for 8+ hours sleep. `;
    if (stress > 7) body += `High stress detected (${stress}/10) — consider meditation or breathing exercises. `;
    tags = ['Active Recovery', 'Deload', 'Self-Care'];
    tip = 'Your recovery IS the workout today. Strategic rest builds strength. Walk 20-30 min, stretch, hydrate.';
    warnings.push('High fatigue detected — skip intense training');
    if (sleep < 6) warnings.push(`Sleep deficit: ${sleep}hrs — this impairs recovery by ~30%`);
    if (stress > 7) warnings.push('Elevated stress — cortisol may impair recovery');
    focusAreas.push('Light walking (20-30 min)');
    focusAreas.push('Stretching & mobility');
    focusAreas.push('Extra hydration');
  }

  // Level-specific insights
  if (level === 'professional') {
    body += 'As a pro, monitor HRV and adjust session RPE accordingly. Track session compliance for periodization analysis.';
    focusAreas.push('Log RPE post-session');
  } else if (level === 'advanced' && (trainingAge ?? 0) >= 5) {
    body += 'With ' + (trainingAge ?? 5) + '+ years of training, focus on weak points and periodization rather than linear progression.';
  } else if (level === 'beginner') {
    body += 'As a beginner, focus on learning movement patterns. Form > weight. Progress will come quickly with consistency.';
    focusAreas.push('Master form before adding weight');
  }

  // Diet-specific insights
  if (dietPref === 'vegetarian' || dietPref === 'jain') {
    tip += ' Ensure adequate B12 and complete protein combos today (paneer + dal, soy + rice). Consider supplementing B12 & Creatine.';
  } else if (dietPref === 'eggetarian') {
    tip += ' Include 3-4 whole eggs today for quality protein + healthy fats. Add dal/legume combos for complete amino acid profile.';
  }

  // Goal-specific insights
  if (goal === 'fat_loss' && readiness >= 55) {
    focusAreas.push('Maintain caloric deficit (~500 kcal)');
    focusAreas.push('30 min low-intensity cardio');
  } else if (goal === 'muscle_gain') {
    focusAreas.push('Caloric surplus (~300 kcal)');
    focusAreas.push('Prioritize compound lifts');
  } else if (goal === 'strength') {
    focusAreas.push('Low rep ranges (3-5 reps)');
    focusAreas.push('Long rest periods (3-5 min)');
  }

  // Water tracking
  if (water < 3) {
    warnings.push(`Low water intake target (${water}L). Aim for 3-4L for optimal performance.`);
  }

  // Metrics
  const metrics: Insight['metrics'] = [
    { label: 'Readiness', value: `${readiness}%`, icon: Heart, status: readiness >= 80 ? 'good' : readiness >= 55 ? 'warn' : 'alert' },
    { label: 'Sleep', value: `${sleep}h`, icon: Moon, status: sleep >= 7 ? 'good' : sleep >= 6 ? 'warn' : 'alert' },
    { label: 'Hydration', value: `${water}L`, icon: Droplets, status: water >= 3 ? 'good' : water >= 2 ? 'warn' : 'alert' },
    { label: 'Streak', value: `${streak}d`, icon: Zap, status: streak >= 7 ? 'good' : streak >= 3 ? 'warn' : 'alert' },
  ];

  return { title, body, tags, tip, metrics, warnings, focusAreas };
}

export default function AiInsights(props: Props) {
  const [insight, setInsight] = useState(() => generateInsight(props));
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setInsight(generateInsight(props));
      setIsRefreshing(false);
    }, 800);
  };

  const statusColors = { good: 'text-mavr-success', warn: 'text-mavr-warning', alert: 'text-primary' };
  const statusBg = { good: 'bg-mavr-success/10', warn: 'bg-mavr-warning/10', alert: 'bg-primary/10' };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mavr-card overflow-hidden"
    >
      <div className="h-1 bg-gradient-to-r from-primary via-primary/60 to-transparent" />

      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <motion.div
              animate={{ rotate: [0, 15, -15, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center"
            >
              <Brain className="w-4 h-4 text-primary" />
            </motion.div>
            <div>
              <p className="font-display font-bold text-sm">MAVR AI Engine</p>
              <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Smart Insights · Precise Tracking
              </p>
            </div>
          </div>
          <Button
            variant="mavr-ghost"
            size="icon"
            className="h-8 w-8"
            onClick={refresh}
            disabled={isRefreshing}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
          </Button>
        </div>

        {/* Quick Metrics */}
        <div className="grid grid-cols-4 gap-2 mb-4">
          {insight.metrics.map((m) => (
            <div key={m.label} className={`rounded-lg p-2 text-center ${statusBg[m.status]}`}>
              <m.icon className={`w-3.5 h-3.5 mx-auto mb-1 ${statusColors[m.status]}`} />
              <p className={`font-display font-bold text-sm ${statusColors[m.status]}`}>{m.value}</p>
              <p className="text-[9px] text-muted-foreground">{m.label}</p>
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={insight.title}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <h4 className="font-display font-bold text-base mb-2">{insight.title}</h4>

            <div className="flex gap-2 mb-3 flex-wrap">
              {insight.tags.map((tag) => (
                <span key={tag} className="px-2 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-display uppercase tracking-wider">
                  {tag}
                </span>
              ))}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{insight.body}</p>

            {/* Warnings */}
            {insight.warnings.length > 0 && (
              <div className="bg-primary/5 border border-primary/20 rounded-lg p-3 mb-3 space-y-1.5">
                {insight.warnings.map((w, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-primary mt-0.5 shrink-0" />
                    <p className="text-xs text-primary/90">{w}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Focus Areas */}
            {insight.focusAreas.length > 0 && (
              <div className="bg-secondary/50 rounded-lg p-3 mb-3">
                <p className="text-[10px] text-mavr-success font-display uppercase tracking-wider mb-2 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" /> Today's Focus
                </p>
                <div className="space-y-1">
                  {insight.focusAreas.map((area, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-foreground/80">
                      <div className="w-1 h-1 rounded-full bg-mavr-success shrink-0" />
                      {area}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* AI Tip */}
            <div className="bg-secondary/50 rounded-lg p-3 flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] text-primary font-display uppercase tracking-wider mb-1">AI Recommendation</p>
                <p className="text-xs text-foreground/80 leading-relaxed">{insight.tip}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
