import { useOnboardingStore } from '@/store/onboarding';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { DietPreference, BudgetLevel } from '@/types/athlete';

const diets: { value: DietPreference; label: string }[] = [
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'eggetarian', label: 'Egg + Veg' },
  { value: 'non_veg', label: 'Non-Veg' },
  { value: 'jain', label: 'Jain' },
  { value: 'other', label: 'Other' },
];

const budgets: { value: BudgetLevel; label: string; desc: string }[] = [
  { value: 'low', label: '₹ Low', desc: '< ₹200/day' },
  { value: 'medium', label: '₹₹ Medium', desc: '₹200-500/day' },
  { value: 'high', label: '₹₹₹ High', desc: '> ₹500/day' },
];

export default function Step6Nutrition() {
  const { data, updateData } = useOnboardingStore();
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold mb-1">Nutrition Preferences</h2>
        <p className="text-muted-foreground text-sm">Budget-aware, practical plans for Indian athletes.</p>
      </div>
      <div className="space-y-4">
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Diet Type</Label>
          <div className="grid grid-cols-3 gap-2 mt-1">
            {diets.map((d) => (
              <button key={d.value} onClick={() => updateData({ dietPreference: d.value })} className={`py-2 rounded-lg text-sm font-display border transition-all ${data.dietPreference === d.value ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary text-muted-foreground'}`}>{d.label}</button>
            ))}
          </div>
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Budget Level</Label>
          <div className="grid grid-cols-3 gap-2 mt-1">
            {budgets.map((b) => (
              <button key={b.value} onClick={() => updateData({ budgetLevel: b.value })} className={`p-2 rounded-lg border text-center transition-all ${data.budgetLevel === b.value ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary text-muted-foreground'}`}>
                <p className="font-display font-semibold text-sm">{b.label}</p>
                <p className="text-xs opacity-60">{b.desc}</p>
              </button>
            ))}
          </div>
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Meals per Day</Label>
          <Input type="number" placeholder="4" value={data.mealFrequency ?? ''} onChange={(e) => updateData({ mealFrequency: Number(e.target.value) })} className="bg-secondary border-border mt-1" />
        </div>
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Allergies (comma separated)</Label>
          <Input placeholder="Dairy, Gluten..." value={(data.allergies ?? []).join(', ')} onChange={(e) => updateData({ allergies: e.target.value.split(',').map(s => s.trim()).filter(Boolean) })} className="bg-secondary border-border mt-1" />
        </div>
      </div>
    </div>
  );
}
