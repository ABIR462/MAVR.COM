import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Sparkles, RefreshCw, ChevronRight } from 'lucide-react';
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
}

function generateInsight(props: Props): { title: string; body: string; tags: string[]; tip: string } {
  const { level, goal, readiness, streak, weight, targetWeight, todayWorkoutDone, todayProteinHit, dietPref } = props;
  const diff = weight && targetWeight ? weight - targetWeight : 0;
  const goalLabel = goal.replace(/_/g, ' ');

  let title = 'Your AI Daily Brief';
  let body = '';
  let tags: string[] = [];
  let tip = '';

  if (readiness >= 80) {
    title = '🟢 High Readiness — Push Hard Today';
    body = `Your recovery metrics look solid at ${readiness}%. This is a green-light day. Focus on progressive overload and hit your compound movements with intensity. ${diff > 0 ? `You're ${diff}kg from your target — stay consistent.` : 'You\'re on track with your body composition goal.'}`;
    tags = ['High Intensity', goalLabel];
    tip = todayProteinHit ? 'Great protein adherence. Maintain it post-workout.' : `Prioritize hitting your protein target today — critical for ${goalLabel}.`;
  } else if (readiness >= 55) {
    title = '🟡 Moderate Readiness — Smart Training';
    body = `Readiness at ${readiness}% suggests moderate recovery. Go for a controlled session — maintain form, avoid max attempts. ${streak > 3 ? `${streak}-day streak is strong. Don't break it, but don't overtrain.` : 'Focus on building consistency before intensity.'}`;
    tags = ['Moderate Load', 'Recovery Focus'];
    tip = 'Add 10 minutes of mobility work today. Consider lighter cardio instead of HIIT.';
  } else {
    title = '🔴 Low Readiness — Active Recovery';
    body = `Your readiness is at ${readiness}%. Your body needs recovery. Skip the heavy session — do light stretching, walking, or yoga. Hydrate well and aim for 8+ hours of sleep tonight.`;
    tags = ['Active Recovery', 'Deload'];
    tip = 'Your recovery is the workout today. Don\'t feel guilty — strategic rest builds strength.';
  }

  if (level === 'professional') {
    body += ' As a pro athlete, monitor your HRV and adjust session RPE accordingly.';
  }

  if (dietPref === 'vegetarian' || dietPref === 'jain') {
    tip += ' Ensure adequate B12 and complete protein sources today (paneer, soy, dal combos).';
  }

  return { title, body, tags, tip };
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

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mavr-card overflow-hidden"
    >
      {/* Header gradient bar */}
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
              <p className="font-display font-bold text-sm">AI Insight Engine</p>
              <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Powered by MAVR AI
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

            <div className="bg-secondary/50 rounded-lg p-3 flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div>
                <p className="text-[10px] text-primary font-display uppercase tracking-wider mb-1">AI Tip</p>
                <p className="text-xs text-foreground/80 leading-relaxed">{insight.tip}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
