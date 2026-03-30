import { useState, useRef, useEffect } from 'react';
import { useOnboardingStore } from '@/store/onboarding';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const genderSuggestions = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];

export default function Step1Identity() {
  const { data, updateData } = useOnboardingStore();
  const [showGenderDropdown, setShowGenderDropdown] = useState(false);
  const [genderFilter, setGenderFilter] = useState(data.gender ?? '');
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) setShowGenderDropdown(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filtered = genderSuggestions.filter(g => g.toLowerCase().includes(genderFilter.toLowerCase()));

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
          <div className="relative" ref={dropdownRef}>
            <Label className="text-xs uppercase tracking-wider text-muted-foreground">Gender (optional)</Label>
            <Input
              placeholder="Select or type"
              value={genderFilter}
              onChange={(e) => { setGenderFilter(e.target.value); updateData({ gender: e.target.value }); setShowGenderDropdown(true); }}
              onFocus={() => setShowGenderDropdown(true)}
              className="bg-secondary border-border mt-1"
            />
            {showGenderDropdown && filtered.length > 0 && (
              <div className="absolute z-50 top-full mt-1 w-full bg-card border border-border rounded-lg shadow-lg overflow-hidden">
                {filtered.map(g => (
                  <button key={g} onClick={() => { updateData({ gender: g }); setGenderFilter(g); setShowGenderDropdown(false); }} className="w-full text-left px-3 py-2 text-sm hover:bg-secondary/50 transition-colors">
                    {g}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
