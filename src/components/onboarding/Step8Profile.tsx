import { useOnboardingStore } from '@/store/onboarding';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const avatarStyles = [
  '🔥 Blaze', '⚡ Bolt', '🦁 Beast', '🎯 Precision', '💎 Diamond', '🏆 Champion',
  '🐺 Alpha', '🦅 Eagle', '🐉 Dragon', '⚔️ Warrior', '🛡️ Titan', '🌊 Tsunami',
];

export default function Step8Profile() {
  const { data, updateData } = useOnboardingStore();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold mb-1">Your Athlete Identity</h2>
        <p className="text-muted-foreground text-sm">Pick your avatar style and set your display name.</p>
      </div>
      <div className="space-y-4">
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Avatar Style</Label>
          <div className="grid grid-cols-3 gap-3 mt-2">
            {avatarStyles.map((a) => (
              <button key={a} onClick={() => updateData({ avatarStyle: a })} className={`p-3 rounded-lg border text-center transition-all ${data.avatarStyle === a ? 'border-primary bg-primary/10 mavr-glow-sm' : 'border-border bg-secondary hover:border-primary/30'}`}>
                <span className="text-2xl block mb-1">{a.split(' ')[0]}</span>
                <span className={`font-display text-[10px] ${data.avatarStyle === a ? 'text-primary' : 'text-muted-foreground'}`}>{a.split(' ')[1]}</span>
              </button>
            ))}
          </div>
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Display Name</Label>
          <Input placeholder={data.name ?? 'Your display name'} value={data.displayName ?? ''} onChange={(e) => updateData({ displayName: e.target.value })} className="bg-secondary border-border mt-1" />
        </div>
      </div>

      <div className="mavr-card p-4 mt-6">
        <p className="font-display text-sm text-muted-foreground mb-2">Preview</p>
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-2xl">
            {data.avatarStyle?.split(' ')[0] ?? '🔥'}
          </div>
          <div>
            <p className="font-display font-bold">{data.displayName || data.name || 'Athlete'}</p>
            <p className="text-xs text-primary font-display">{data.level ? data.level.charAt(0).toUpperCase() + data.level.slice(1) : 'Beginner'} · {data.goal?.replace('_', ' ') ?? 'General Fitness'}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
