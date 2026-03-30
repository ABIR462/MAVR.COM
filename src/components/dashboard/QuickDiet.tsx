import { UtensilsCrossed, Clock } from 'lucide-react';

interface Props {
  calorieTarget: number;
  proteinTarget: number;
  dietPref: string;
  budget: string;
}

const sampleMeals: Record<string, { time: string; meal: string; calories: number; protein: number }[]> = {
  non_veg: [
    { time: '8:00 AM', meal: 'Eggs + Oats + Banana', calories: 450, protein: 30 },
    { time: '12:30 PM', meal: 'Chicken Rice Bowl + Curd', calories: 550, protein: 40 },
    { time: '4:00 PM', meal: 'Whey Shake + Almonds', calories: 250, protein: 30 },
    { time: '7:30 PM', meal: 'Fish Curry + Roti + Salad', calories: 500, protein: 35 },
  ],
  vegetarian: [
    { time: '8:00 AM', meal: 'Paneer Paratha + Curd', calories: 450, protein: 22 },
    { time: '12:30 PM', meal: 'Rajma Rice + Buttermilk', calories: 500, protein: 18 },
    { time: '4:00 PM', meal: 'Soy Shake + Peanuts', calories: 280, protein: 25 },
    { time: '7:30 PM', meal: 'Dal + Roti + Paneer Bhurji', calories: 520, protein: 28 },
  ],
  eggetarian: [
    { time: '8:00 AM', meal: 'Egg Bhurji + Toast', calories: 420, protein: 28 },
    { time: '12:30 PM', meal: 'Chole Rice + Raita', calories: 500, protein: 20 },
    { time: '4:00 PM', meal: 'Egg Sandwich + Shake', calories: 350, protein: 28 },
    { time: '7:30 PM', meal: 'Dal Fry + Roti + Egg Curry', calories: 500, protein: 30 },
  ],
};

export default function QuickDiet({ calorieTarget, proteinTarget, dietPref, budget }: Props) {
  const meals = sampleMeals[dietPref] || sampleMeals.non_veg;

  return (
    <div className="mavr-card p-5 h-full">
      <div className="flex items-center gap-2 mb-4">
        <UtensilsCrossed className="w-5 h-5 text-mavr-warning" />
        <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">Today's Diet</h3>
      </div>
      <div className="space-y-2">
        {meals.map((m, i) => (
          <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
            <div>
              <span className="text-sm font-medium">{m.meal}</span>
              <span className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5"><Clock className="w-3 h-3" />{m.time}</span>
            </div>
            <div className="text-right text-xs text-muted-foreground">
              <p>{m.calories} kcal</p>
              <p className="text-mavr-warning">{m.protein}g protein</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-3 text-xs">
        <span className="text-muted-foreground">Target: {calorieTarget} kcal · {proteinTarget}g protein</span>
        <span className="text-primary capitalize">{budget}</span>
      </div>
    </div>
  );
}
