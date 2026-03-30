import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UtensilsCrossed, Clock, ChevronDown, ChevronUp, Repeat, ShoppingCart, Flame, Egg } from 'lucide-react';

interface Props {
  calorieTarget: number;
  proteinTarget: number;
  dietPref: string;
  budget: string;
}

interface Ingredient {
  name: string;
  qty: string;
}

interface MealDetail {
  time: string;
  meal: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: Ingredient[];
  method: string[];
  substitute: string;
  prepTime: string;
}

const sampleMeals: Record<string, MealDetail[]> = {
  non_veg: [
    {
      time: '8:00 AM', meal: 'Egg Oats Bowl + Banana', calories: 450, protein: 30, carbs: 52, fat: 14,
      ingredients: [
        { name: 'Whole Eggs', qty: '3' }, { name: 'Rolled Oats', qty: '50g' },
        { name: 'Banana', qty: '1 medium' }, { name: 'Honey', qty: '1 tsp' }, { name: 'Cinnamon', qty: 'pinch' }
      ],
      method: ['Boil or scramble 3 eggs with salt & pepper.', 'Cook oats in water/milk for 3-4 min.', 'Top oats with sliced banana, honey & cinnamon.', 'Serve eggs on the side.'],
      substitute: 'Replace oats with poha or upma. Replace eggs with paneer bhurji for veg option.',
      prepTime: '10 min'
    },
    {
      time: '12:30 PM', meal: 'Chicken Rice Bowl + Curd', calories: 580, protein: 42, carbs: 65, fat: 12,
      ingredients: [
        { name: 'Chicken Breast', qty: '150g' }, { name: 'Basmati Rice', qty: '1 cup cooked' },
        { name: 'Curd', qty: '100g' }, { name: 'Onion', qty: '1 small' },
        { name: 'Mixed Spices', qty: 'to taste' }, { name: 'Oil', qty: '1 tsp' }
      ],
      method: ['Marinate chicken with turmeric, chili powder & salt for 15 min.', 'Heat oil, sauté onions until golden.', 'Add chicken, cook on medium heat 8-10 min until done.', 'Serve over steamed rice with curd on the side.'],
      substitute: 'Replace chicken with soya chunks (50g dry) or paneer (150g). Replace rice with roti (2).',
      prepTime: '25 min'
    },
    {
      time: '4:00 PM', meal: 'Whey Protein Shake + Almonds', calories: 280, protein: 32, carbs: 12, fat: 14,
      ingredients: [
        { name: 'Whey Protein', qty: '1 scoop (30g)' }, { name: 'Milk/Water', qty: '250ml' },
        { name: 'Almonds', qty: '10-12 pcs' }, { name: 'Ice', qty: 'optional' }
      ],
      method: ['Add whey protein to shaker with milk or water.', 'Shake well for 30 seconds.', 'Have almonds alongside the shake.'],
      substitute: 'Replace whey with sattu drink (40g sattu + lemon + salt). Replace almonds with roasted chana (30g).',
      prepTime: '3 min'
    },
    {
      time: '7:30 PM', meal: 'Fish Curry + Roti + Salad', calories: 520, protein: 38, carbs: 48, fat: 16,
      ingredients: [
        { name: 'Fish (Rohu/Surmai)', qty: '200g' }, { name: 'Whole Wheat Roti', qty: '2' },
        { name: 'Tomato', qty: '2' }, { name: 'Onion', qty: '1' },
        { name: 'Ginger-Garlic Paste', qty: '1 tsp' }, { name: 'Cucumber Salad', qty: '1 bowl' }
      ],
      method: ['Clean fish, marinate with turmeric & salt.', 'Make gravy: sauté onions, add ginger-garlic paste, tomatoes, cook 5 min.', 'Add fish pieces, cover & cook on low for 12-15 min.', 'Serve with 2 rotis and fresh salad.'],
      substitute: 'Replace fish with egg curry (3 eggs) or mushroom curry. Replace roti with rice.',
      prepTime: '30 min'
    },
  ],
  vegetarian: [
    {
      time: '8:00 AM', meal: 'Paneer Paratha + Curd', calories: 480, protein: 24, carbs: 48, fat: 22,
      ingredients: [
        { name: 'Paneer (crumbled)', qty: '80g' }, { name: 'Whole Wheat Atta', qty: '2 rotis worth' },
        { name: 'Curd', qty: '100g' }, { name: 'Green Chili', qty: '1' }, { name: 'Coriander', qty: 'handful' }
      ],
      method: ['Mix crumbled paneer with chopped chili, coriander, salt & cumin.', 'Stuff into rolled atta and make parathas on tawa with minimal ghee.', 'Serve hot with curd.'],
      substitute: 'Replace paneer with mashed moong dal or tofu. Replace paratha with idli-sambar.',
      prepTime: '20 min'
    },
    {
      time: '12:30 PM', meal: 'Rajma Rice + Buttermilk', calories: 520, protein: 20, carbs: 78, fat: 10,
      ingredients: [
        { name: 'Rajma (soaked)', qty: '1 cup' }, { name: 'Rice', qty: '1 cup cooked' },
        { name: 'Tomato', qty: '2' }, { name: 'Onion', qty: '1' },
        { name: 'Buttermilk', qty: '1 glass' }, { name: 'Spices', qty: 'to taste' }
      ],
      method: ['Pressure cook soaked rajma for 4-5 whistles until soft.', 'Make masala: sauté onions, add tomatoes, ginger-garlic, cook till oil separates.', 'Add rajma, simmer 10 min. Mash slightly for thick gravy.', 'Serve over rice with chilled buttermilk.'],
      substitute: 'Replace rajma with chole or dal makhani. Replace rice with jeera rice or roti.',
      prepTime: '35 min'
    },
    {
      time: '4:00 PM', meal: 'Soy Protein Shake + Peanuts', calories: 300, protein: 28, carbs: 18, fat: 16,
      ingredients: [
        { name: 'Soy Protein Powder', qty: '1 scoop' }, { name: 'Banana', qty: '1/2' },
        { name: 'Milk', qty: '200ml' }, { name: 'Roasted Peanuts', qty: '20g' }
      ],
      method: ['Blend soy protein, banana & milk together.', 'Have roasted peanuts on the side.'],
      substitute: 'Replace with sattu shake (40g sattu + jaggery + milk). Replace peanuts with makhana.',
      prepTime: '5 min'
    },
    {
      time: '7:30 PM', meal: 'Dal + Roti + Paneer Bhurji', calories: 540, protein: 30, carbs: 52, fat: 22,
      ingredients: [
        { name: 'Toor Dal', qty: '1 cup' }, { name: 'Paneer', qty: '100g' },
        { name: 'Roti', qty: '2' }, { name: 'Onion', qty: '1' },
        { name: 'Tomato', qty: '1' }, { name: 'Ghee', qty: '1 tsp' }
      ],
      method: ['Pressure cook dal with turmeric, salt. Temper with cumin, hing, garlic.', 'Crumble paneer, sauté with onions, tomatoes, green chili & spices.', 'Make fresh rotis on tawa.', 'Serve dal, bhurji & rotis together.'],
      substitute: 'Replace paneer with tofu or sprouted moong. Replace dal with sambar.',
      prepTime: '30 min'
    },
  ],
  eggetarian: [
    {
      time: '8:00 AM', meal: 'Egg Bhurji + Toast', calories: 420, protein: 28, carbs: 35, fat: 18,
      ingredients: [
        { name: 'Eggs', qty: '3' }, { name: 'Whole Wheat Bread', qty: '2 slices' },
        { name: 'Onion', qty: '1 small' }, { name: 'Tomato', qty: '1 small' },
        { name: 'Green Chili', qty: '1' }, { name: 'Butter', qty: '1 tsp' }
      ],
      method: ['Heat butter, sauté onions & green chili.', 'Add tomato, cook 2 min.', 'Crack eggs, scramble with salt, turmeric & pepper.', 'Toast bread. Serve bhurji on or with toast.'],
      substitute: 'Replace toast with paratha. Add cheese slice for extra protein & calories.',
      prepTime: '10 min'
    },
    {
      time: '12:30 PM', meal: 'Chole Rice + Raita', calories: 520, protein: 22, carbs: 72, fat: 14,
      ingredients: [
        { name: 'Chole (soaked)', qty: '1 cup' }, { name: 'Rice', qty: '1 cup cooked' },
        { name: 'Curd', qty: '100g' }, { name: 'Cucumber', qty: '1/4' },
        { name: 'Onion', qty: '1' }, { name: 'Chole Masala', qty: '1 tbsp' }
      ],
      method: ['Pressure cook soaked chole for 4 whistles.', 'Make masala with onion, tomato, ginger-garlic. Add chole masala.', 'Add cooked chole, simmer 10 min.', 'Make raita: mix curd with grated cucumber, cumin, salt.'],
      substitute: 'Replace chole with rajma or lobia. Replace rice with 2 bhature (for cheat meal).',
      prepTime: '35 min'
    },
    {
      time: '4:00 PM', meal: 'Egg Sandwich + Protein Shake', calories: 380, protein: 30, carbs: 28, fat: 16,
      ingredients: [
        { name: 'Boiled Eggs', qty: '2' }, { name: 'Whole Wheat Bread', qty: '2 slices' },
        { name: 'Mayo (light)', qty: '1 tsp' }, { name: 'Lettuce', qty: '2 leaves' },
        { name: 'Whey Protein', qty: '1/2 scoop' }, { name: 'Milk', qty: '150ml' }
      ],
      method: ['Mash boiled eggs with mayo, salt, pepper.', 'Layer on bread with lettuce.', 'Make half-scoop protein shake with milk.'],
      substitute: 'Replace egg sandwich with sprout chaat + boiled egg. Replace whey with buttermilk.',
      prepTime: '8 min'
    },
    {
      time: '7:30 PM', meal: 'Dal Fry + Roti + Egg Curry', calories: 530, protein: 32, carbs: 55, fat: 18,
      ingredients: [
        { name: 'Masoor Dal', qty: '1 cup' }, { name: 'Eggs', qty: '2' },
        { name: 'Roti', qty: '2' }, { name: 'Onion', qty: '1' },
        { name: 'Tomato', qty: '2' }, { name: 'Oil', qty: '1 tbsp' }
      ],
      method: ['Cook dal with turmeric, temper with cumin, garlic, dry chili.', 'Hard boil 2 eggs, halve them.', 'Make onion-tomato gravy, add eggs, simmer 5 min.', 'Serve dal, egg curry & rotis together.'],
      substitute: 'Replace egg curry with anda fry (fried eggs). Replace dal with mixed dal.',
      prepTime: '30 min'
    },
  ],
};

export default function QuickDiet({ calorieTarget, proteinTarget, dietPref, budget }: Props) {
  const meals = sampleMeals[dietPref] || sampleMeals.non_veg;
  const [expanded, setExpanded] = useState<number | null>(null);

  const totalCal = meals.reduce((s, m) => s + m.calories, 0);
  const totalPro = meals.reduce((s, m) => s + m.protein, 0);

  return (
    <div className="mavr-card p-5 h-full">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <UtensilsCrossed className="w-5 h-5 text-mavr-warning" />
          <h3 className="font-display font-semibold text-sm uppercase tracking-wider text-muted-foreground">Today's Diet</h3>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <Flame className="w-3 h-3" />{totalCal} kcal · <Egg className="w-3 h-3" />{totalPro}g
        </div>
      </div>

      <div className="space-y-1">
        {meals.map((m, i) => (
          <div key={i} className="border border-border/30 rounded-lg overflow-hidden">
            <button
              onClick={() => setExpanded(expanded === i ? null : i)}
              className="w-full flex items-center justify-between p-3 hover:bg-secondary/30 transition-colors text-left"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium truncate">{m.meal}</span>
                </div>
                <span className="flex items-center gap-1 text-xs text-muted-foreground mt-0.5">
                  <Clock className="w-3 h-3" />{m.time} · {m.prepTime}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right text-xs text-muted-foreground hidden sm:block">
                  <p>{m.calories} kcal</p>
                  <p className="text-mavr-warning">{m.protein}g P · {m.carbs}g C · {m.fat}g F</p>
                </div>
                {expanded === i ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
              </div>
            </button>

            <AnimatePresence>
              {expanded === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="overflow-hidden"
                >
                  <div className="px-3 pb-3 space-y-3 border-t border-border/30 pt-3">
                    {/* Macros bar */}
                    <div className="flex gap-2 text-[10px] sm:hidden">
                      <span className="px-1.5 py-0.5 rounded bg-primary/10 text-primary">{m.calories} kcal</span>
                      <span className="px-1.5 py-0.5 rounded bg-mavr-warning/10 text-mavr-warning">{m.protein}g P</span>
                      <span className="px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">{m.carbs}g C</span>
                      <span className="px-1.5 py-0.5 rounded bg-secondary text-muted-foreground">{m.fat}g F</span>
                    </div>

                    {/* Ingredients */}
                    <div>
                      <p className="text-[10px] text-primary font-display uppercase tracking-wider mb-1.5 flex items-center gap-1">
                        <ShoppingCart className="w-3 h-3" /> Ingredients
                      </p>
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                        {m.ingredients.map((ing, j) => (
                          <div key={j} className="flex items-center justify-between text-xs">
                            <span className="text-foreground/80">{ing.name}</span>
                            <span className="text-muted-foreground font-mono text-[10px]">{ing.qty}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Method */}
                    <div>
                      <p className="text-[10px] text-primary font-display uppercase tracking-wider mb-1.5">How to Cook</p>
                      <ol className="space-y-1">
                        {m.method.map((step, j) => (
                          <li key={j} className="text-xs text-foreground/70 flex gap-2">
                            <span className="text-primary font-display font-bold shrink-0">{j + 1}.</span>
                            {step}
                          </li>
                        ))}
                      </ol>
                    </div>

                    {/* Substitute */}
                    <div className="bg-secondary/50 rounded-lg p-2.5 flex items-start gap-2">
                      <Repeat className="w-3.5 h-3.5 text-mavr-warning mt-0.5 shrink-0" />
                      <div>
                        <p className="text-[10px] text-mavr-warning font-display uppercase tracking-wider mb-0.5">Substitute</p>
                        <p className="text-xs text-foreground/70 leading-relaxed">{m.substitute}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="flex justify-between mt-3 text-xs">
        <span className="text-muted-foreground">Target: {calorieTarget} kcal · {proteinTarget}g protein</span>
        <span className="text-primary capitalize">{budget} budget</span>
      </div>
    </div>
  );
}
