import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAthleteStore } from '@/store/athlete';
import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Zap, Target, TrendingUp, Shield } from 'lucide-react';

const features = [
  { icon: Target, label: 'Personalized Plans', desc: 'AI-powered diet & workout charts built for you' },
  { icon: Zap, label: 'Daily Clarity', desc: 'Know exactly what to do every single day' },
  { icon: TrendingUp, label: 'Real Tracking', desc: 'Progress, readiness, and consistency metrics' },
  { icon: Shield, label: 'Pro Event Mode', desc: 'Advanced tracking for competitive athletes' },
];

export default function Landing() {
  const navigate = useNavigate();
  const isOnboarded = useAthleteStore((s) => s.isOnboarded);

  useEffect(() => {
    if (isOnboarded) navigate('/dashboard');
  }, [isOnboarded, navigate]);

  return (
    <div className="min-h-screen mavr-gradient-bg flex flex-col">
      {/* Animated background grid */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03]" style={{
        backgroundImage: `linear-gradient(hsl(var(--primary)/0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)/0.3) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
      }} />

      <header className="relative z-10 flex items-center justify-between px-6 py-5">
        <h1 className="font-display text-2xl font-bold tracking-wider">
          <span className="text-primary">M</span>AVR
        </h1>
        <Button variant="mavr-outline" size="sm" onClick={() => navigate('/onboarding')}>
          Get Started
        </Button>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-2xl"
        >
          <p className="text-primary font-display text-sm tracking-[0.3em] uppercase mb-4">Athlete Operating System</p>
          <h2 className="font-display text-4xl sm:text-6xl font-bold leading-tight mb-6">
            What should you do <br />
            <span className="text-primary mavr-glow-text">today</span> to perform better?
          </h2>
          <p className="text-muted-foreground text-lg max-w-md mx-auto mb-8">
            MAVR assesses, classifies, prescribes, and tracks — so you never face training or nutrition confusion again.
          </p>
          <div className="flex gap-4 justify-center">
            <Button variant="mavr" size="lg" onClick={() => navigate('/onboarding')}>
              Start Your Engine
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 max-w-3xl w-full"
        >
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="mavr-card-hover p-4 text-center"
            >
              <f.icon className="w-6 h-6 text-primary mx-auto mb-2" />
              <p className="font-display font-semibold text-sm mb-1">{f.label}</p>
              <p className="text-muted-foreground text-xs">{f.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </main>

      <footer className="relative z-10 text-center py-6 text-muted-foreground text-xs">
        Built for Indian athletes. From beginner to professional.
      </footer>
    </div>
  );
}
