import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Menu, X, Dumbbell, UtensilsCrossed, Pill, User, LogOut, BarChart3, Shield, Zap } from 'lucide-react';
import { useAthleteStore } from '@/store/athlete';
import AnimatedIcon from './AnimatedIcon';

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { icon: Dumbbell, label: 'Workout', animation: 'bounce' as const, action: () => { setOpen(false); document.getElementById('workout-section')?.scrollIntoView({ behavior: 'smooth' }); } },
    { icon: UtensilsCrossed, label: 'Diet Plan', animation: 'shake' as const, action: () => { setOpen(false); document.getElementById('diet-section')?.scrollIntoView({ behavior: 'smooth' }); } },
    { icon: Pill, label: 'Supplements', animation: 'pulse' as const, action: () => { setOpen(false); document.getElementById('supplements-section')?.scrollIntoView({ behavior: 'smooth' }); } },
    { icon: BarChart3, label: 'Progress', animation: 'glow' as const, action: () => { setOpen(false); document.getElementById('progress-section')?.scrollIntoView({ behavior: 'smooth' }); } },
    { icon: Shield, label: 'Pro Mode', animation: 'pulse' as const, action: () => { setOpen(false); document.getElementById('pro-section')?.scrollIntoView({ behavior: 'smooth' }); } },
    { icon: User, label: 'Profile', animation: 'glow' as const, action: () => { setOpen(false); navigate('/profile'); } },
  ];

  return (
    <div className="lg:hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-10 h-10 rounded-lg border border-border flex items-center justify-center hover:border-primary/30 transition-colors"
      >
        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="absolute right-4 top-16 z-50 w-64 mavr-card border-primary/20 p-2 shadow-xl"
            >
              <div className="flex items-center gap-2 px-3 py-2 mb-1 border-b border-border/50">
                <Zap className="w-4 h-4 text-primary" />
                <span className="font-display font-bold text-sm tracking-wider">MAVR Menu</span>
              </div>

              {navItems.map((item, i) => (
                <motion.button
                  key={item.label}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={item.action}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-secondary/50 transition-colors text-left group"
                >
                  <AnimatedIcon icon={item.icon} animation={item.animation} size={18} className="group-hover:text-primary" />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors font-display">{item.label}</span>
                </motion.button>
              ))}

              <div className="border-t border-border/50 mt-1 pt-1">
                <button
                  onClick={() => {
                    setOpen(false);
                    useAthleteStore.setState({ isOnboarded: false });
                    navigate('/');
                  }}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-destructive/10 transition-colors text-left group"
                >
                  <LogOut className="w-4.5 h-4.5 text-muted-foreground group-hover:text-destructive" />
                  <span className="text-sm text-muted-foreground group-hover:text-destructive transition-colors font-display">Sign Out</span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
