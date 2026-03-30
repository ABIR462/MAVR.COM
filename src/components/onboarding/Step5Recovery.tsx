import { useOnboardingStore } from '@/store/onboarding';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Step5Recovery() {
  const { data, updateData } = useOnboardingStore();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold mb-1">Recovery & Lifestyle</h2>
        <p className="text-muted-foreground text-sm">Recovery is half the game. Let's understand yours.</p>
      </div>
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Sleep (hrs/night)</Label>
            <Input type="number" placeholder="7" value={data.sleepHours ?? ''} onChange={(e) => updateData({ sleepHours: Number(e.target.value) })} className="bg-secondary border-border mt-1" />
          </div>
          <div>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Stress (1-10)</Label>
            <Input type="number" placeholder="5" min={1} max={10} value={data.stressLevel ?? ''} onChange={(e) => updateData({ stressLevel: Number(e.target.value) })} className="bg-secondary border-border mt-1" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Water (L/day)</Label>
            <Input type="number" step="0.5" placeholder="3" value={data.waterIntake ?? ''} onChange={(e) => updateData({ waterIntake: Number(e.target.value) })} className="bg-secondary border-border mt-1" />
          </div>
          <div>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Daily Steps</Label>
            <Input type="number" placeholder="8000" value={data.dailySteps ?? ''} onChange={(e) => updateData({ dailySteps: Number(e.target.value) })} className="bg-secondary border-border mt-1" />
          </div>
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Activity Level</Label>
          <div className="grid grid-cols-3 gap-2 mt-1">
            {['Sedentary', 'Moderate', 'Active'].map((a) => (
              <button key={a} onClick={() => updateData({ activityLevel: a.toLowerCase() })} className={`py-2 rounded-lg text-sm font-display border transition-all ${data.activityLevel === a.toLowerCase() ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary text-muted-foreground'}`}>{a}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
