import { useState, useRef, useEffect } from 'react';
import { useOnboardingStore } from '@/store/onboarding';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { DietPreference, BudgetLevel } from '@/types/athlete';

const diets: { value: DietPreference; label: string; desc: string }[] = [
  { value: 'vegetarian', label: '🥬 Vegetarian', desc: 'No meat or eggs' },
  { value: 'eggetarian', label: '🥚 Egg + Veg', desc: 'Vegetarian + eggs' },
  { value: 'non_veg', label: '🍗 Non-Veg', desc: 'All food types' },
  { value: 'jain', label: '🌱 Jain', desc: 'No root vegetables' },
  { value: 'other', label: '📋 Other', desc: 'Custom diet' },
];

const budgets: { value: BudgetLevel; label: string; desc: string }[] = [
  { value: 'low', label: '₹ Low', desc: '< ₹200/day' },
  { value: 'medium', label: '₹₹ Medium', desc: '₹200-500/day' },
  { value: 'high', label: '₹₹₹ High', desc: '> ₹500/day' },
];

const mealOptions = ['3 meals', '4 meals', '5 meals', '6 meals'];
const commonAllergies = ['Dairy', 'Gluten', 'Nuts', 'Soy', 'Eggs', 'Shellfish', 'Lactose'];
const commonSupplements = ['Whey Protein', 'Creatine', 'Multivitamin', 'Fish Oil', 'BCAA', 'Pre-workout', 'Vitamin D', 'Zinc', 'Ashwagandha'];

export default function Step6Nutrition() {
  const { data, updateData } = useOnboardingStore();
  const [showAllergyDrop, setShowAllergyDrop] = useState(false);
  const [showSuppDrop, setShowSuppDrop] = useState(false);
  const allergyRef = useRef<HTMLDivElement>(null);
  const suppRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (allergyRef.current && !allergyRef.current.contains(e.target as Node)) setShowAllergyDrop(false);
      if (suppRef.current && !suppRef.current.contains(e.target as Node)) setShowSuppDrop(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const toggleAllergy = (a: string) => {
    const current = data.allergies ?? [];
    updateData({ allergies: current.includes(a) ? current.filter(x => x !== a) : [...current, a] });
  };

  const toggleSupp = (s: string) => {
    const current = data.supplements ?? [];
    updateData({ supplements: current.includes(s) ? current.filter(x => x !== s) : [...current, s] });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold mb-1">Nutrition Preferences</h2>
        <p className="text-muted-foreground text-sm">Budget-aware, practical plans for Indian athletes.</p>
      </div>
      <div className="space-y-4">
        <div>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Diet Type</Label>
          <div className="grid grid-cols-2 gap-2 mt-1">
            {diets.map((d) => (
              <button key={d.value} onClick={() => updateData({ dietPreference: d.value })} className={`p-3 rounded-lg border text-left transition-all ${data.dietPreference === d.value ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary text-muted-foreground hover:border-primary/30'}`}>
                <p className="font-display font-semibold text-sm">{d.label}</p>
                <p className="text-[10px] opacity-70">{d.desc}</p>
              </button>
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
          <div className="grid grid-cols-4 gap-2 mt-1">
            {mealOptions.map((m) => {
              const num = parseInt(m);
              return (
                <button key={m} onClick={() => updateData({ mealFrequency: num })} className={`py-2 rounded-lg text-xs font-display border transition-all ${data.mealFrequency === num ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-secondary text-muted-foreground'}`}>{m}</button>
              );
            })}
          </div>
        </div>

        {/* Allergies dropdown */}
        <div className="relative" ref={allergyRef}>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Allergies / Intolerances</Label>
          <button
            onClick={() => setShowAllergyDrop(!showAllergyDrop)}
            className="w-full text-left mt-1 px-3 py-2 rounded-md bg-secondary border border-border text-sm text-muted-foreground"
          >
            {(data.allergies ?? []).length > 0 ? (data.allergies ?? []).join(', ') : 'Select allergies (if any)...'}
          </button>
          {showAllergyDrop && (
            <div className="absolute z-50 top-full mt-1 w-full bg-card border border-border rounded-lg shadow-lg max-h-40 overflow-y-auto">
              {commonAllergies.map(a => (
                <button key={a} onClick={() => toggleAllergy(a)} className={`w-full text-left px-3 py-2 text-sm transition-colors flex items-center gap-2 ${(data.allergies ?? []).includes(a) ? 'bg-primary/10 text-primary' : 'hover:bg-secondary/50'}`}>
                  <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center text-[10px] ${(data.allergies ?? []).includes(a) ? 'bg-primary border-primary text-primary-foreground' : 'border-border'}`}>
                    {(data.allergies ?? []).includes(a) && '✓'}
                  </span>
                  {a}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Supplements dropdown */}
        <div className="relative" ref={suppRef}>
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Current Supplements</Label>
          <button
            onClick={() => setShowSuppDrop(!showSuppDrop)}
            className="w-full text-left mt-1 px-3 py-2 rounded-md bg-secondary border border-border text-sm text-muted-foreground"
          >
            {(data.supplements ?? []).length > 0 ? (data.supplements ?? []).join(', ') : 'Select supplements...'}
          </button>
          {showSuppDrop && (
            <div className="absolute z-50 top-full mt-1 w-full bg-card border border-border rounded-lg shadow-lg max-h-40 overflow-y-auto">
              {commonSupplements.map(s => (
                <button key={s} onClick={() => toggleSupp(s)} className={`w-full text-left px-3 py-2 text-sm transition-colors flex items-center gap-2 ${(data.supplements ?? []).includes(s) ? 'bg-primary/10 text-primary' : 'hover:bg-secondary/50'}`}>
                  <span className={`w-3.5 h-3.5 rounded border flex items-center justify-center text-[10px] ${(data.supplements ?? []).includes(s) ? 'bg-primary border-primary text-primary-foreground' : 'border-border'}`}>
                    {(data.supplements ?? []).includes(s) && '✓'}
                  </span>
                  {s}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
