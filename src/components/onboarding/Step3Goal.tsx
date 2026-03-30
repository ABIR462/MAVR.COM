import { useOnboardingStore } from '@/store/onboarding';
import type { Goal } from '@/types/athlete';
import { Target, Dumbbell, Repeat, Zap, Trophy, Calendar, Heart } from 'lucide-react';

const goals: { value: Goal; label: string; icon: React.ElementType; desc: string }[] = [
  { value: 'fat_loss', label: 'Fat Loss', icon: Target, desc: 'Burn fat, get lean' },
  { value: 'muscle_gain', label: 'Muscle Gain', icon: Dumbbell, desc: 'Build size & mass' },
  { value: 'recomposition', label: 'Recomposition', icon: Repeat, desc: 'Lose fat, gain muscle' },
  { value: 'strength', label: 'Strength', icon: Zap, desc: 'Get stronger' },
  { value: 'athletic_performance', label: 'Athletic Performance', icon: Trophy, desc: 'Sport-specific gains' },
  { value: 'event_preparation', label: 'Event Prep', icon: Calendar, desc: 'Compete-ready' },
  { value: 'general_fitness', label: 'General Fitness', icon: Heart, desc: 'Stay healthy & active' },
];

export default function Step3Goal() {
  const { data, updateData } = useOnboardingStore();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold mb-1">What's your goal?</h2>
        <p className="text-muted-foreground text-sm">This drives your entire plan — diet, workout, and tracking.</p>
      </div>
      <div className="grid grid-cols-1 gap-3">
        {goals.map((g) => (
          <button key={g.value} onClick={() => updateData({ goal: g.value })}
            className={`flex items-center gap-4 p-4 rounded-lg border transition-all text-left ${data.goal === g.value ? 'border-primary bg-primary/10 mavr-glow-sm' : 'border-border bg-secondary hover:border-primary/30'}`}>
            <g.icon className={`w-5 h-5 flex-shrink-0 ${data.goal === g.value ? 'text-primary' : 'text-muted-foreground'}`} />
            <div>
              <p className={`font-display font-semibold text-sm ${data.goal === g.value ? 'text-primary' : 'text-foreground'}`}>{g.label}</p>
              <p className="text-xs text-muted-foreground">{g.desc}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
