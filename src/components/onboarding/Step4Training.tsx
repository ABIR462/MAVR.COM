import { useState, useRef, useEffect } from 'react';
import { useOnboardingStore } from '@/store/onboarding';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { AthleteLevel, TrainingEnvironment } from '@/types/athlete';

const levels: { value: AthleteLevel; label: string; desc: string }[] = [
  { value: 'beginner', label: 'Beginner', desc: '< 1 year training' },
  { value: 'intermediate', label: 'Intermediate', desc: '1-3 years consistent' },
  { value: 'advanced', label: 'Advanced', desc: '3-7 years serious' },
  { value: 'professional', label: 'Professional', desc: 'Competitive athlete' },
];

const envOptions: { value: TrainingEnvironment; label: string }[] = [
  { value: 'gym', label: 'Gym' },
  { value: 'home', label: 'Home' },
  { value: 'hybrid', label: 'Hybrid' },
];

const dayOptions = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const weakMuscleOptions = ['Chest', 'Back', 'Shoulders', 'Arms', 'Legs', 'Core', 'Calves', 'Glutes', 'Hamstrings', 'Forearms'];
const equipmentOptions = ['Barbell', 'Dumbbells', 'Resistance Bands', 'Pull-up Bar', 'Cables', 'Machines', 'Kettlebell', 'TRX', 'None'];

export default function Step4Training() {
  const { data, updateData } = useOnboardingStore();
  const [showWeakDropdown, setShowWeakDropdown] = useState(false);
  const [showEquipDropdown, setShowEquipDropdown] = useState(false);
  const weakRef = useRef<HTMLDivElement>(null);
  const equipRef = useRef<HTMLDivElement>(null);

  const toggleDay = (d: string) => {
    const current = data.preferredDays ?? [];
    updateData({ preferredDays: current.includes(d) ? current.filter((x) => x !== d) : [...current, d] });
  };

  const toggleWeak = (m: string) => {
    const current = data.weakMuscles ?? [];
    updateData({ weakMuscles: current.includes(m) ? current.filter(x => x !== m) : [...current, m] });
  };

  const toggleEquip = (e: string) => {
    const current = data.equipment ?? [];
    updateData({ equipment: current.includes(e) ? current.filter(x => x !== e) : [...current, e] });
  };

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (weakRef.current && !weakRef.current.contains(e.target as Node)) setShowWeakDropdown(false);
      if (equipRef.current && !equipRef.current.contains(e.target as Node)) setShowEquipDropdown(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold mb-1">Training Background</h2>
        <p className="text-muted-foreground text-sm">Your training history shapes your plan.</p>
      </div>
      <div className="space-y-4">
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Experience Level</Label>
          <div className="grid grid-cols-2 gap-2 mt-1">
            {levels.map((l) => (
              <button key={l.value} onClick={() => updateData({ level: l.value })} className={`p-3 rounded-lg border text-left transition-all ${data.level === l.value ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary text-muted-foreground hover:border-primary/30'}`}>
                <p className="font-display font-semibold text-sm">{l.label}</p>
                <p className="text-xs opacity-70">{l.desc}</p>
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Training Age (years)</Label>
            <Input type="number" placeholder="2" value={data.trainingAge ?? ''} onChange={(e) => updateData({ trainingAge: Number(e.target.value) })} className="bg-secondary border-border mt-1" />
          </div>
          <div>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Days/week</Label>
            <Input type="number" placeholder="4" value={data.workoutFrequency ?? ''} onChange={(e) => updateData({ workoutFrequency: Number(e.target.value) })} className="bg-secondary border-border mt-1" />
          </div>
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Preferred Days</Label>
          <div className="flex gap-2 mt-1 flex-wrap">
            {dayOptions.map((d) => (
              <button key={d} onClick={() => toggleDay(d)} className={`px-3 py-1.5 rounded-md text-xs font-display border transition-all ${(data.preferredDays ?? []).includes(d) ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary text-muted-foreground'}`}>{d}</button>
            ))}
          </div>
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Environment</Label>
          <div className="grid grid-cols-3 gap-2 mt-1">
            {envOptions.map((e) => (
              <button key={e.value} onClick={() => updateData({ environment: e.value })} className={`py-2 rounded-lg text-sm font-display border transition-all ${data.environment === e.value ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary text-muted-foreground'}`}>{e.label}</button>
            ))}
          </div>
        </div>

        {/* Equipment dropdown */}
        <div className="relative" ref={equipRef}>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Available Equipment</Label>
          <button
            onClick={() => setShowEquipDropdown(!showEquipDropdown)}
            className="w-full text-left mt-1 px-3 py-2 rounded-md bg-secondary border border-border text-sm text-muted-foreground"
          >
            {(data.equipment ?? []).length > 0 ? (data.equipment ?? []).join(', ') : 'Select equipment...'}
          </button>
          {showEquipDropdown && (
            <div className="absolute z-50 top-full mt-1 w-full bg-card border border-border rounded-lg shadow-lg max-h-40 overflow-y-auto">
              {equipmentOptions.map(e => (
                <button key={e} onClick={() => toggleEquip(e)} className={`w-full text-left px-3 py-2 text-sm transition-colors flex items-center gap-2 ${(data.equipment ?? []).includes(e) ? 'bg-primary/10 text-primary' : 'hover:bg-secondary/50'}`}>
                  <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center text-[10px] ${(data.equipment ?? []).includes(e) ? 'bg-primary border-primary text-primary-foreground' : 'border-border'}`}>
                    {(data.equipment ?? []).includes(e) && '✓'}
                  </span>
                  {e}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Weak muscles dropdown */}
        <div className="relative" ref={weakRef}>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Weak Muscle Groups</Label>
          <button
            onClick={() => setShowWeakDropdown(!showWeakDropdown)}
            className="w-full text-left mt-1 px-3 py-2 rounded-md bg-secondary border border-border text-sm text-muted-foreground"
          >
            {(data.weakMuscles ?? []).length > 0 ? (data.weakMuscles ?? []).join(', ') : 'Select weak areas...'}
          </button>
          {showWeakDropdown && (
            <div className="absolute z-50 top-full mt-1 w-full bg-card border border-border rounded-lg shadow-lg max-h-40 overflow-y-auto">
              {weakMuscleOptions.map(m => (
                <button key={m} onClick={() => toggleWeak(m)} className={`w-full text-left px-3 py-2 text-sm transition-colors flex items-center gap-2 ${(data.weakMuscles ?? []).includes(m) ? 'bg-primary/10 text-primary' : 'hover:bg-secondary/50'}`}>
                  <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center text-[10px] ${(data.weakMuscles ?? []).includes(m) ? 'bg-primary border-primary text-primary-foreground' : 'border-border'}`}>
                    {(data.weakMuscles ?? []).includes(m) && '✓'}
                  </span>
                  {m}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
