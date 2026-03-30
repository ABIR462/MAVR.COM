import { motion, AnimatePresence } from 'framer-motion';
import { useAthleteStore } from '@/store/athlete';
import { Check, Dumbbell, Beef, Droplets, Flame, Footprints, Salad } from 'lucide-react';

const items = [
  { key: 'workoutDone' as const, label: 'Workout Completed', icon: Dumbbell },
  { key: 'proteinHit' as const, label: 'Protein Target Hit', icon: Beef },
  { key: 'waterHit' as const, label: 'Water Target Hit', icon: Droplets },
  { key: 'caloriesAligned' as const, label: 'Calories Aligned', icon: Flame },
  { key: 'stepsCompleted' as const, label: 'Steps Completed', icon: Footprints },
  { key: 'dietFollowed' as const, label: 'Diet Plan Followed', icon: Salad },
];

export default function ChecklistSection() {
  const { todayCheckIn, toggleCheckItem } = useAthleteStore();

  return (
    <div className="mavr-card p-5">
      <h3 className="font-display font-semibold text-sm mb-4 text-muted-foreground uppercase tracking-wider">Daily Checklist</h3>
      <div className="space-y-2">
        {items.map((item) => {
          const checked = !!todayCheckIn[item.key];
          return (
            <motion.button
              key={item.key}
              onClick={() => toggleCheckItem(item.key)}
              whileTap={{ scale: 0.97 }}
              className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all duration-300 ${
                checked
                  ? 'border-mavr-success/30 bg-mavr-success/5'
                  : 'border-border bg-secondary/50 hover:border-primary/20'
              }`}
            >
              <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                checked ? 'border-mavr-success bg-mavr-success' : 'border-muted-foreground/30'
              }`}>
                <AnimatePresence>
                  {checked && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                    >
                      <Check className="w-3.5 h-3.5 text-background" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <item.icon className={`w-4 h-4 flex-shrink-0 ${checked ? 'text-mavr-success' : 'text-muted-foreground'}`} />
              <span className={`text-sm font-medium flex-1 text-left transition-colors ${checked ? 'text-mavr-success line-through opacity-70' : 'text-foreground'}`}>
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
