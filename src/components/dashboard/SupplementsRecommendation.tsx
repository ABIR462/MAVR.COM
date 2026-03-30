import { motion } from 'framer-motion';
import { Pill, Star, IndianRupee, Info } from 'lucide-react';
import type { BudgetLevel, Goal, DietPreference } from '@/types/athlete';

interface Props {
  goal: Goal | string;
  dietPref: DietPreference | string;
  budget: BudgetLevel | string;
  weight: number;
  level: string;
}

interface Supplement {
  name: string;
  dosage: string;
  timing: string;
  priority: 'essential' | 'recommended' | 'optional';
  priceRange: string;
}

function getSupplements(goal: string, dietPref: string, budget: string, weight: number, level: string): Supplement[] {
  const supps: Supplement[] = [];

  // Essential for everyone
  supps.push({
    name: 'Whey Protein',
    dosage: `${Math.round(weight * 0.4)}g (1-2 scoops)`,
    timing: 'Post-workout or between meals',
    priority: 'essential',
    priceRange: '₹1,500–2,500/kg',
  });

  // Vegetarian needs more protein support
  if (dietPref === 'vegetarian' || dietPref === 'jain') {
    supps.push({
      name: 'Plant Protein Blend',
      dosage: '30g daily',
      timing: 'Morning or post-workout',
      priority: 'essential',
      priceRange: '₹1,800–3,000/kg',
    });
  }

  // Creatine for muscle/strength goals
  if (['muscle_gain', 'strength', 'recomposition', 'athletic_performance'].includes(goal)) {
    supps.push({
      name: 'Creatine Monohydrate',
      dosage: '5g daily',
      timing: 'Post-workout with carbs',
      priority: 'essential',
      priceRange: '₹500–900/250g',
    });
  }

  // Multivitamin
  supps.push({
    name: 'Multivitamin',
    dosage: '1 tablet daily',
    timing: 'With breakfast',
    priority: 'recommended',
    priceRange: '₹300–700/60 tabs',
  });

  // Omega-3 for recovery
  if (level === 'advanced' || level === 'professional') {
    supps.push({
      name: 'Omega-3 Fish Oil',
      dosage: '1000mg EPA+DHA',
      timing: 'With meals',
      priority: 'recommended',
      priceRange: '₹400–800/60 caps',
    });
  }

  // Fat loss specific
  if (goal === 'fat_loss') {
    supps.push({
      name: 'L-Carnitine',
      dosage: '2g daily',
      timing: '30 min before cardio',
      priority: 'optional',
      priceRange: '₹600–1,200/60 servings',
    });
    supps.push({
      name: 'Green Tea Extract',
      dosage: '500mg daily',
      timing: 'Morning',
      priority: 'optional',
      priceRange: '₹250–500/60 caps',
    });
  }

  // Performance athletes
  if (level === 'professional' || goal === 'athletic_performance') {
    supps.push({
      name: 'Beta-Alanine',
      dosage: '3.2g daily',
      timing: 'Pre-workout',
      priority: 'recommended',
      priceRange: '₹800–1,500/250g',
    });
    supps.push({
      name: 'Electrolyte Mix',
      dosage: '1 serving',
      timing: 'During workout',
      priority: 'essential',
      priceRange: '₹400–900/30 servings',
    });
  }

  // Vitamin D for everyone in India
  supps.push({
    name: 'Vitamin D3',
    dosage: '2000 IU daily',
    timing: 'With fatty meal',
    priority: 'recommended',
    priceRange: '₹200–400/60 caps',
  });

  // Budget filter - remove optional if low budget
  if (budget === 'low') {
    return supps.filter((s) => s.priority !== 'optional');
  }

  return supps;
}

const priorityColors = {
  essential: 'text-primary border-primary/30 bg-primary/5',
  recommended: 'text-mavr-warning border-mavr-warning/30 bg-mavr-warning/5',
  optional: 'text-muted-foreground border-border bg-secondary/30',
};

const priorityDots = {
  essential: 'bg-primary',
  recommended: 'bg-mavr-warning',
  optional: 'bg-muted-foreground',
};

export default function SupplementsRecommendation({ goal, dietPref, budget, weight, level }: Props) {
  const supplements = getSupplements(goal, dietPref, budget, weight, level);

  return (
    <div className="mavr-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <motion.div
          animate={{ rotate: [0, -10, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 4 }}
        >
          <Pill className="w-5 h-5 text-primary" />
        </motion.div>
        <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">Supplement Stack</h3>
        <div className="ml-auto flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <IndianRupee className="w-3 h-3" />
          <span className="capitalize">{budget} budget</span>
        </div>
      </div>

      <div className="space-y-2">
        {supplements.map((supp, i) => (
          <motion.div
            key={supp.name}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`p-3 rounded-lg border ${priorityColors[supp.priority]}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className={`w-2 h-2 rounded-full flex-shrink-0 ${priorityDots[supp.priority]}`} />
                <div className="min-w-0">
                  <p className="font-display font-semibold text-sm truncate">{supp.name}</p>
                  <p className="text-xs text-muted-foreground">{supp.dosage} · {supp.timing}</p>
                </div>
              </div>
              <span className="text-[10px] text-muted-foreground whitespace-nowrap">{supp.priceRange}</span>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex items-center gap-2 mt-4 p-2 rounded bg-secondary/50 text-xs text-muted-foreground">
        <Info className="w-3.5 h-3.5 flex-shrink-0" />
        <span>Recommendations based on your goal, diet & budget. Consult a professional before starting.</span>
      </div>

      {/* Priority legend */}
      <div className="flex items-center gap-4 mt-3 text-[10px] text-muted-foreground">
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-primary" /> Essential</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-mavr-warning" /> Recommended</span>
        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-muted-foreground" /> Optional</span>
      </div>
    </div>
  );
}
