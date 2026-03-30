import { useOnboardingStore } from '@/store/onboarding';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function Step1Identity() {
  const { data, updateData } = useOnboardingStore();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold mb-1">Let's start with you</h2>
        <p className="text-muted-foreground text-sm">Basic identity to personalize your MAVR experience.</p>
      </div>
      <div className="space-y-4">
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Name</Label>
          <Input placeholder="Your name" value={data.name ?? ''} onChange={(e) => updateData({ name: e.target.value })} className="bg-secondary border-border mt-1" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Age</Label>
            <Input type="number" placeholder="25" value={data.age ?? ''} onChange={(e) => updateData({ age: Number(e.target.value) })} className="bg-secondary border-border mt-1" />
          </div>
          <div>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Gender (optional)</Label>
            <Input placeholder="Male / Female / Other" value={data.gender ?? ''} onChange={(e) => updateData({ gender: e.target.value })} className="bg-secondary border-border mt-1" />
          </div>
        </div>
      </div>
    </div>
  );
}
