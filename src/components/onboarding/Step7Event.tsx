import { useOnboardingStore } from '@/store/onboarding';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

const eventTypes = ['Fight Camp', 'Football Trial', 'Powerlifting Meet', 'Marathon', 'Physique Prep', 'Transformation Challenge', 'Other'];

export default function Step7Event() {
  const { data, updateData } = useOnboardingStore();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold mb-1">Event & Athlete Mode</h2>
        <p className="text-muted-foreground text-sm">Competing? We'll activate deeper tracking.</p>
      </div>
      <div className="space-y-4">
        <div className="flex items-center justify-between mavr-card p-4">
          <div>
            <p className="font-display font-semibold text-sm">Preparing for an Event?</p>
            <p className="text-xs text-muted-foreground">Enables event countdown & advanced tracking</p>
          </div>
          <Switch checked={data.preparingForEvent ?? false} onCheckedChange={(v) => updateData({ preparingForEvent: v })} />
        </div>

        {data.preparingForEvent && (
          <div className="space-y-4 animate-fade-up">
            <div>
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Event Type</Label>
              <div className="grid grid-cols-2 gap-2 mt-1">
                {eventTypes.map((e) => (
                  <button key={e} onClick={() => updateData({ eventType: e })} className={`py-2 px-3 rounded-lg text-sm font-display border transition-all text-left ${data.eventType === e ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary text-muted-foreground'}`}>{e}</button>
                ))}
              </div>
            </div>
            <div>
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">Event Date</Label>
              <Input type="date" value={data.eventDate ?? ''} onChange={(e) => updateData({ eventDate: e.target.value })} className="bg-secondary border-border mt-1" />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mavr-card p-4">
          <div>
            <p className="font-display font-semibold text-sm">Pro Athlete</p>
            <p className="text-xs text-muted-foreground">Unlocks advanced metrics & coach-style overview</p>
          </div>
          <Switch checked={data.isProAthlete ?? false} onCheckedChange={(v) => updateData({ isProAthlete: v })} />
        </div>
      </div>
    </div>
  );
}
