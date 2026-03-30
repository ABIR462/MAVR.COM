import { motion, useScroll, useTransform } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAthleteStore } from '@/store/athlete';
import { useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import mavrLogo from '@/assets/mavr-logo.png';
import {
  Zap, Target, TrendingUp, Shield, Brain, Dumbbell,
  UtensilsCrossed, BarChart3, CalendarCheck, Sparkles,
  ChevronDown, ArrowRight, Activity, Users, CheckCircle,
  Clock, Lock, Smartphone, Globe, Database
} from 'lucide-react';

const features = [
  { icon: Target, label: 'Smart Classification', desc: 'AI classifies your level — beginner to pro — and adapts your entire training & nutrition protocol.' },
  { icon: UtensilsCrossed, label: 'Diet Engine', desc: 'Budget-aware Indian diet plans with recipes, ingredients, cooking steps, macros & substitutions.' },
  { icon: Dumbbell, label: 'Workout Charts', desc: 'Level-based workouts with warmups, rest periods, intensity, equipment & substitutes.' },
  { icon: Brain, label: 'AI Insights', desc: 'AI-powered daily readiness analysis, focus areas, warnings & personalized recommendations.' },
  { icon: BarChart3, label: 'Progression Tracking', desc: 'Body metrics, strength trends, consistency heatmaps, weight goals & streaks.' },
  { icon: Shield, label: 'Pro Event Mode', desc: 'Advanced tracking for fight camps, meets, marathons with fatigue & compliance monitoring.' },
];

const howItWorks = [
  { step: '01', title: 'Assess', desc: 'Complete your athlete profile — body data, goals, training history, nutrition preferences.' },
  { step: '02', title: 'Classify', desc: 'AI classifies your level and builds a structured, periodized plan foundation.' },
  { step: '03', title: 'Execute', desc: 'Follow your daily workout + diet chart with one-tap check-ins & tracking.' },
  { step: '04', title: 'Track & Adjust', desc: 'Track progress, get readiness scores, and AI refines your plan continuously.' },
];

const stats = [
  { value: '500+', label: 'Athletes Active' },
  { value: '12K+', label: 'Workouts Logged' },
  { value: '95%', label: 'Consistency Rate' },
  { value: '4.9★', label: 'User Rating' },
];

const platformCapabilities = [
  { icon: Database, label: 'Complete Athlete OS', desc: 'Not just a fitness app — a full operating system that manages training, nutrition, recovery & performance as one ecosystem.' },
  { icon: Clock, label: 'Daily Clarity in 30 Seconds', desc: 'Open MAVR each morning and know exactly what to eat, how to train, and what to focus on — zero guesswork.' },
  { icon: Lock, label: 'Data-Driven Personalization', desc: 'Every recommendation adapts to YOUR body, YOUR budget, YOUR schedule. No generic cookie-cutter plans.' },
  { icon: Smartphone, label: 'Mobile-First Experience', desc: 'Designed for how Indian athletes actually use apps — fast, thumb-friendly, works on any device.' },
  { icon: Globe, label: 'Built for Indian Athletes', desc: 'Indian food options, INR budget tiers, local supplement recommendations, vegetarian/Jain support.' },
  { icon: CheckCircle, label: 'Habit-Building System', desc: 'Daily check-ins, streak tracking, and consistency scoring that creates real long-term habits.' },
];

export default function Landing() {
  const navigate = useNavigate();
  const isOnboarded = useAthleteStore((s) => s.isOnboarded);
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 0.95]);

  useEffect(() => {
    if (isOnboarded) navigate('/dashboard');
  }, [isOnboarded, navigate]);

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Animated background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `linear-gradient(hsl(var(--primary)/0.3) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--primary)/0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-primary/3 blur-[100px]" />
      </div>

      {/* Floating particles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-primary/30"
            animate={{ y: [0, -300, 0], x: [0, Math.sin(i * 0.8) * 60, 0], opacity: [0, 0.8, 0] }}
            transition={{ duration: 8 + i * 2, repeat: Infinity, delay: i * 1.2 }}
            style={{ left: `${10 + i * 12}%`, top: `${70 + (i % 3) * 10}%` }}
          />
        ))}
      </div>

      {/* Navigation */}
      <nav className="relative z-20 flex items-center justify-between px-6 md:px-12 py-5 border-b border-border/50 backdrop-blur-sm bg-background/80">
        <div className="flex items-center gap-2">
          <img src={mavrLogo} alt="MAVR" className="h-8 w-auto" />
        </div>
        <div className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
          <a href="#features" className="hover:text-foreground transition-colors">Features</a>
          <a href="#how-it-works" className="hover:text-foreground transition-colors">How It Works</a>
          <a href="#platform" className="hover:text-foreground transition-colors">Platform</a>
          <a href="#ai" className="hover:text-foreground transition-colors">AI Engine</a>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="mavr-outline" size="sm" onClick={() => navigate('/onboarding')}>
            Sign In
          </Button>
          <Button variant="mavr" size="sm" onClick={() => navigate('/onboarding')} className="hidden sm:inline-flex">
            Get Started
          </Button>
        </div>
      </nav>

      {/* HERO */}
      <motion.section
        ref={heroRef}
        style={{ opacity: heroOpacity, scale: heroScale }}
        className="relative z-10 flex flex-col items-center justify-center text-center px-6 pt-20 pb-24 md:pt-32 md:pb-32 min-h-[85vh]"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-8"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary" />
            <span className="text-primary font-display text-xs tracking-[0.2em] uppercase">AI-Powered Athlete Operating System</span>
          </motion.div>

          <h2 className="font-display text-5xl sm:text-7xl font-bold leading-[1.1] mb-6">
            What should you do<br />
            <span className="text-primary mavr-glow-text">today</span> to perform<br />
            <span className="text-primary mavr-glow-text">better</span>?
          </h2>

          <p className="text-muted-foreground text-lg md:text-xl max-w-xl mx-auto mb-10 leading-relaxed">
            MAVR is the athlete operating system that assesses, classifies, prescribes, and tracks — so you never face training or nutrition confusion again.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="mavr" size="lg" onClick={() => navigate('/onboarding')} className="text-base px-10 h-12">
              Start Your Engine <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/onboarding')}
              className="text-base h-12 border-border hover:border-foreground/30 gap-2"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign in with Google
            </Button>
          </div>
        </motion.div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8"
        >
          <ChevronDown className="w-5 h-5 text-muted-foreground" />
        </motion.div>
      </motion.section>

      {/* Stats bar */}
      <section className="relative z-10 border-y border-border/50 bg-card/50 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="font-display text-3xl font-bold text-primary mavr-glow-text">{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-display text-sm tracking-[0.3em] uppercase mb-3">Core Features</p>
          <h3 className="font-display text-3xl sm:text-4xl font-bold">
            Everything an athlete needs.<br />
            <span className="text-muted-foreground">Nothing they don't.</span>
          </h3>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -4, borderColor: 'hsl(var(--primary) / 0.4)' }}
              className="mavr-card-hover p-6 group"
            >
              <motion.div
                animate={{ y: [0, -3, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: i * 0.5 }}
                className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:mavr-glow-sm transition-all"
              >
                <f.icon className="w-5 h-5 text-primary" />
              </motion.div>
              <p className="font-display font-bold text-base mb-2">{f.label}</p>
              <p className="text-muted-foreground text-sm leading-relaxed">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how-it-works" className="relative z-10 border-y border-border/50 bg-card/30">
        <div className="max-w-5xl mx-auto px-6 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-primary font-display text-sm tracking-[0.3em] uppercase mb-3">The MAVR Loop</p>
            <h3 className="font-display text-3xl sm:text-4xl font-bold">
              Assess → Classify → Execute → Track
            </h3>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {howItWorks.map((h, i) => (
              <motion.div
                key={h.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="relative"
              >
                <span className="font-display text-5xl font-bold text-primary/10">{h.step}</span>
                <h4 className="font-display text-lg font-bold mt-1 mb-2">{h.title}</h4>
                <p className="text-muted-foreground text-sm leading-relaxed">{h.desc}</p>
                {i < howItWorks.length - 1 && (
                  <ArrowRight className="hidden lg:block absolute top-8 -right-4 w-4 h-4 text-primary/30" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PLATFORM CAPABILITIES */}
      <section id="platform" className="relative z-10 max-w-6xl mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary font-display text-sm tracking-[0.3em] uppercase mb-3">Why MAVR</p>
          <h3 className="font-display text-3xl sm:text-4xl font-bold">
            Not just another fitness app.<br />
            <span className="text-muted-foreground">A complete athlete SaaS platform.</span>
          </h3>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {platformCapabilities.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="mavr-card p-6"
            >
              <c.icon className="w-6 h-6 text-primary mb-3" />
              <p className="font-display font-bold text-sm mb-2">{c.label}</p>
              <p className="text-muted-foreground text-xs leading-relaxed">{c.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI ENGINE */}
      <section id="ai" className="relative z-10 border-y border-border/50 bg-card/30">
        <div className="max-w-5xl mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 mb-6">
                <Brain className="w-3.5 h-3.5 text-primary" />
                <span className="text-primary text-xs font-display tracking-wider uppercase">AI-Powered</span>
              </div>
              <h3 className="font-display text-3xl sm:text-4xl font-bold mb-4">
                Intelligence that<br />
                <span className="text-primary">adapts to you</span>
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                MAVR uses a hybrid AI engine — rule-based logic for structure, AI for personalization. Your diet chart, workout plan, readiness score, and daily recommendations are all generated from your real data.
              </p>
              <ul className="space-y-3">
                {[
                  'Personalized diet charts with recipes & macros',
                  'Daily AI-powered readiness & recovery analysis',
                  'Smart substitutions for exercises & meals',
                  'Weekly performance insights & plan adjustments',
                  'Pro event-mode guidance & risk warnings',
                  'Budget-aware Indian nutrition recommendations',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-foreground/80">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="mavr-card p-6 border-primary/20"
            >
              <div className="flex items-center gap-2 mb-4">
                <Activity className="w-4 h-4 text-primary" />
                <span className="font-display text-sm font-semibold">AI Daily Insight Preview</span>
              </div>
              <div className="space-y-3 text-sm">
                <div className="bg-secondary/50 rounded-lg p-3">
                  <p className="text-muted-foreground text-xs mb-1">Readiness Score</p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 rounded-full bg-background overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: '82%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: 'easeOut' }}
                        className="h-full rounded-full bg-mavr-success"
                      />
                    </div>
                    <span className="font-display font-bold text-mavr-success">82%</span>
                  </div>
                </div>
                <div className="bg-secondary/50 rounded-lg p-3">
                  <p className="text-muted-foreground text-xs mb-1">AI Recommendation</p>
                  <p className="text-foreground/80 text-xs leading-relaxed">
                    "Recovery looks solid. Push today's session — focus on compound lifts with progressive overload. Hit 150g protein post-workout."
                  </p>
                </div>
                <div className="bg-secondary/50 rounded-lg p-3">
                  <p className="text-muted-foreground text-xs mb-1">Today's Focus</p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-display">Upper Body</span>
                    <span className="px-2 py-0.5 rounded bg-mavr-success/10 text-mavr-success text-xs font-display">High Intensity</span>
                    <span className="px-2 py-0.5 rounded bg-mavr-warning/10 text-mavr-warning text-xs font-display">Progressive Overload</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* For Indian Athletes */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/5 mb-6">
            <Users className="w-3.5 h-3.5 text-primary" />
            <span className="text-primary text-xs font-display tracking-wider uppercase">Made for India</span>
          </div>
          <h3 className="font-display text-3xl sm:text-4xl font-bold mb-4">
            Built for <span className="text-primary">Indian athletes</span>
          </h3>
          <p className="text-muted-foreground max-w-xl mx-auto leading-relaxed mb-10">
            Budget-aware nutrition plans with Indian food options, cooking instructions & local ingredients. Vegetarian, eggetarian, non-veg, and Jain diet support. Practical meal plans that work with your local market and budget.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-lg mx-auto">
            {[
              { emoji: '🥗', label: 'Diet Aware' },
              { emoji: '💰', label: 'Budget Friendly' },
              { emoji: '🇮🇳', label: 'Indian Foods' },
              { emoji: '📖', label: 'Full Recipes' },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <span className="text-3xl">{item.emoji}</span>
                <p className="text-xs text-muted-foreground mt-2 font-display">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* CTA */}
      <section className="relative z-10 border-t border-border/50 bg-card/30">
        <div className="max-w-4xl mx-auto px-6 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-3xl sm:text-5xl font-bold mb-6">
              Stop guessing.<br />
              <span className="text-primary mavr-glow-text">Start performing.</span>
            </h3>
            <p className="text-muted-foreground text-lg max-w-md mx-auto mb-8">
              Join MAVR and get your personalized athlete plan in under 5 minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="mavr" size="lg" onClick={() => navigate('/onboarding')} className="text-base px-10 h-12">
                Start Your Engine <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => navigate('/onboarding')}
                className="text-base h-12 border-border hover:border-foreground/30 gap-2"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Sign in with Google
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-border/50 bg-card/30">
        <div className="max-w-5xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <img src={mavrLogo} alt="MAVR" className="h-6 w-auto" />
          </div>
          <p className="text-muted-foreground text-xs">
            Built for Indian athletes. From beginner to professional. © 2026 MAVR
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
