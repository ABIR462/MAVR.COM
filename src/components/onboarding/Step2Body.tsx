import { useOnboardingStore } from '@/store/onboarding';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Step2Body() {
  const { data, updateData } = useOnboardingStore();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold mb-1">Body Data</h2>
        <p className="text-muted-foreground text-sm">This helps us calculate targets and track your progress.</p>
      </div>
      <div className="space-y-4">
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Height (cm)</Label>
          <Input type="number" placeholder="170" value={data.height ?? ''} onChange={(e) => updateData({ height: Number(e.target.value) })} className="bg-secondary border-border mt-1" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Current Weight (kg)</Label>
            <Input type="number" placeholder="70" value={data.weight ?? ''} onChange={(e) => updateData({ weight: Number(e.target.value) })} className="bg-secondary border-border mt-1" />
          </div>
          <div>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Target Weight (kg)</Label>
            <Input type="number" placeholder="65" value={data.targetWeight ?? ''} onChange={(e) => updateData({ targetWeight: Number(e.target.value) })} className="bg-secondary border-border mt-1" />
          </div>
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Body Type (optional)</Label>
          <div className="grid grid-cols-3 gap-2 mt-1">
            {['Ectomorph', 'Mesomorph', 'Endomorph'].map((t) => (
              <button key={t} onClick={() => updateData({ bodyType: t.toLowerCase() })} className={`py-2 px-3 rounded-lg text-sm font-display border transition-all ${data.bodyType === t.toLowerCase() ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary text-muted-foreground hover:border-primary/30'}`}>
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
