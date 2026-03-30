import { motion } from 'framer-motion';
import { useAthleteStore } from '@/store/athlete';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import mavrLogo from '@/assets/mavr-logo.png';
import {
  User, Award, Target, Activity, Calendar, Scale, Ruler,
  ArrowLeft, Edit3, Save, Zap, TrendingUp, Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function Profile() {
  const navigate = useNavigate();
  const { isOnboarded, profile, level, streak, consistencyScore, readinessScore, bodywearStage } = useAthleteStore();
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(profile.displayName || profile.name || '');
  const [editWeight, setEditWeight] = useState(String(profile.weight ?? ''));
  const [editTargetWeight, setEditTargetWeight] = useState(String(profile.targetWeight ?? ''));

  useEffect(() => {
    if (!isOnboarded) navigate('/');
  }, [isOnboarded, navigate]);

  const avatar = profile.avatarStyle?.split(' ')[0] ?? '🔥';
  const goal = profile.goal?.replace(/_/g, ' ') ?? 'General Fitness';

  const handleSave = () => {
    useAthleteStore.setState((s) => ({
      profile: {
        ...s.profile,
        displayName: editName,
        weight: Number(editWeight) || s.profile.weight,
        targetWeight: Number(editTargetWeight) || s.profile.targetWeight,
      }
    }));
    setEditing(false);
  };

  const bodywearLabel = bodywearStage === 'start_fit' ? 'Start Fit' : bodywearStage === 'build_fit' ? 'Build Fit' : 'Peak Fit';

  const stats = [
    { label: 'Level', value: level, icon: Award, color: 'text-primary' },
    { label: 'Streak', value: `${streak} days`, icon: Zap, color: 'text-mavr-warning' },
    { label: 'Consistency', value: `${consistencyScore}%`, icon: TrendingUp, color: 'text-mavr-success' },
    { label: 'Readiness', value: `${readinessScore}%`, icon: Activity, color: 'text-primary' },
  ];

  return (
    <div className="min-h-screen mavr-gradient-bg">
      <div className="max-w-2xl mx-auto px-4 pb-8">
        {/* Header */}
        <header className="flex items-center gap-3 py-5">
          <Button variant="mavr-ghost" size="icon" onClick={() => navigate('/dashboard')}>
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <img src={mavrLogo} alt="MAVR" className="h-6 w-auto" />
          <h1 className="font-display text-xl font-bold">Athlete Profile</h1>
        </header>

        {/* Avatar + Name */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mavr-card p-6 mb-6 text-center relative">
          <div className="w-20 h-20 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center text-4xl mx-auto mb-3 mavr-glow-sm">
            {avatar}
          </div>
          {editing ? (
            <Input value={editName} onChange={(e) => setEditName(e.target.value)} className="max-w-[200px] mx-auto text-center mb-1 bg-secondary border-primary/20" />
          ) : (
            <h2 className="font-display text-2xl font-bold">{profile.displayName || profile.name || 'Athlete'}</h2>
          )}
          <p className="text-primary font-display capitalize text-sm">{level} · {goal}</p>
          <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
            <Shield className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-display font-semibold text-primary">{bodywearLabel}</span>
          </div>

          <Button variant="mavr-ghost" size="icon" className="absolute top-4 right-4" onClick={() => editing ? handleSave() : setEditing(true)}>
            {editing ? <Save className="w-4 h-4 text-mavr-success" /> : <Edit3 className="w-4 h-4" />}
          </Button>
        </motion.div>

        {/* Stats Grid */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid grid-cols-2 gap-3 mb-6">
          {stats.map((s) => (
            <div key={s.label} className="mavr-card p-4 flex items-center gap-3">
              <s.icon className={`w-5 h-5 ${s.color}`} />
              <div>
                <p className="font-display font-bold capitalize">{s.value}</p>
                <p className="text-xs text-muted-foreground">{s.label}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Body Metrics */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mavr-card p-5 mb-6">
          <h3 className="font-display font-semibold text-sm mb-4 text-muted-foreground uppercase tracking-wider">Body Metrics</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="flex items-center justify-center gap-1 mb-1"><Ruler className="w-3.5 h-3.5 text-muted-foreground" /></div>
              <p className="font-display text-xl font-bold">{profile.height ?? '--'}</p>
              <p className="text-xs text-muted-foreground">Height cm</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 mb-1"><Scale className="w-3.5 h-3.5 text-muted-foreground" /></div>
              {editing ? (
                <Input value={editWeight} onChange={(e) => setEditWeight(e.target.value)} className="text-center text-lg font-bold h-8 bg-secondary border-primary/20" />
              ) : (
                <p className="font-display text-xl font-bold">{profile.weight ?? '--'}</p>
              )}
              <p className="text-xs text-muted-foreground">Weight kg</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1 mb-1"><Target className="w-3.5 h-3.5 text-primary" /></div>
              {editing ? (
                <Input value={editTargetWeight} onChange={(e) => setEditTargetWeight(e.target.value)} className="text-center text-lg font-bold h-8 bg-secondary border-primary/20" />
              ) : (
                <p className="font-display text-xl font-bold">{profile.targetWeight ?? '--'}</p>
              )}
              <p className="text-xs text-muted-foreground">Target kg</p>
            </div>
          </div>
        </motion.div>

        {/* Training Details */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="mavr-card p-5 mb-6">
          <h3 className="font-display font-semibold text-sm mb-4 text-muted-foreground uppercase tracking-wider">Training Details</h3>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <InfoRow label="Environment" value={profile.environment ?? '--'} />
            <InfoRow label="Frequency" value={`${profile.workoutFrequency ?? '--'}x / week`} />
            <InfoRow label="Training Age" value={`${profile.trainingAge ?? '--'} years`} />
            <InfoRow label="Diet" value={(profile.dietPreference ?? '--').replace(/_/g, ' ')} />
            <InfoRow label="Sleep" value={`${profile.sleepHours ?? '--'} hrs`} />
            <InfoRow label="Steps Goal" value={`${profile.dailySteps ?? '--'}`} />
          </div>
        </motion.div>

        {/* Event Status */}
        {profile.preparingForEvent && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mavr-card p-5 border-primary/20">
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="w-5 h-5 text-primary animate-pulse-glow" />
              <h3 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider">Event Mode</h3>
            </div>
            <div className="grid grid-cols-2 gap-3 text-sm">
              <InfoRow label="Event" value={profile.eventType ?? '--'} />
              <InfoRow label="Date" value={profile.eventDate ?? '--'} />
              <InfoRow label="Phase" value={profile.currentPhase ?? '--'} />
              <InfoRow label="Pro Athlete" value={profile.isProAthlete ? 'Yes' : 'No'} />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-muted-foreground text-xs">{label}</span>
      <span className="font-display font-semibold capitalize">{value}</span>
    </div>
  );
}
