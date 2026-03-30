import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  Shield, Calendar, Activity, AlertTriangle, TrendingUp,
  Heart, Brain, Gauge, ClipboardCheck, ChevronDown, ChevronUp,
  Thermometer, Zap, Eye
} from 'lucide-react';
import { useAthleteStore } from '@/store/athlete';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';

export default function ProAthleteSection() {
  const { profile, readinessScore } = useAthleteStore();
  const [expanded, setExpanded] = useState(false);
  const [fatigue, setFatigue] = useState(4);
  const [soreness, setSoreness] = useState(3);
  const [motivation, setMotivation] = useState(7);
  const [rhr, setRhr] = useState('');
  const [notes, setNotes] = useState('');

  const eventDaysLeft = profile.eventDate
    ? Math.max(0, Math.ceil((new Date(profile.eventDate).getTime() - Date.now()) / 86400000))
    : null;

  // Risk assessment
  const riskLevel = fatigue >= 7 || soreness >= 7 ? 'high' : fatigue >= 5 || soreness >= 5 ? 'moderate' : 'low';
  const riskColor = riskLevel === 'high' ? 'text-destructive' : riskLevel === 'moderate' ? 'text-mavr-warning' : 'text-mavr-success';
  const riskBg = riskLevel === 'high' ? 'border-destructive/30 bg-destructive/5' : riskLevel === 'moderate' ? 'border-mavr-warning/30 bg-mavr-warning/5' : 'border-mavr-success/30 bg-mavr-success/5';

  // Compliance score (simulated)
  const complianceScore = 82;
  const sessionsDone = 18;
  const sessionsPlanned = 22;

  const readinessItems = [
    { label: 'Fatigue', value: fatigue, max: 10, icon: Thermometer, color: fatigue > 6 ? 'text-destructive' : 'text-mavr-warning' },
    { label: 'Soreness', value: soreness, max: 10, icon: AlertTriangle, color: soreness > 6 ? 'text-destructive' : 'text-mavr-warning' },
    { label: 'Motivation', value: motivation, max: 10, icon: Brain, color: motivation > 6 ? 'text-mavr-success' : 'text-mavr-warning' },
    { label: 'Readiness', value: readinessScore, max: 100, icon: Heart, color: readinessScore > 70 ? 'text-mavr-success' : 'text-primary' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="mavr-card border-primary/20 overflow-hidden"
    >
      {/* Header */}
      <div className="p-5 flex items-center justify-between cursor-pointer" onClick={() => setExpanded(!expanded)}>
        <div className="flex items-center gap-3">
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center"
          >
            <Shield className="w-5 h-5 text-primary" />
          </motion.div>
          <div>
            <h3 className="font-display font-bold text-sm">Pro Athlete Mode</h3>
            <p className="text-xs text-muted-foreground">
              {profile.eventType ?? 'Event'} · Advanced Tracking
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {eventDaysLeft !== null && (
            <div className="text-right">
              <p className="font-display text-lg font-bold text-primary">{eventDaysLeft}</p>
              <p className="text-[10px] text-muted-foreground">days left</p>
            </div>
          )}
          {expanded ? <ChevronUp className="w-4 h-4 text-muted-foreground" /> : <ChevronDown className="w-4 h-4 text-muted-foreground" />}
        </div>
      </div>

      {expanded && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="border-t border-border"
        >
          {/* Risk Banner */}
          <div className={`mx-5 mt-4 p-3 rounded-lg border ${riskBg} flex items-center gap-2`}>
            <AlertTriangle className={`w-4 h-4 ${riskColor}`} />
            <span className={`text-xs font-display font-semibold capitalize ${riskColor}`}>
              {riskLevel} Risk — {riskLevel === 'high' ? 'Consider rest day or active recovery' : riskLevel === 'moderate' ? 'Monitor closely, adjust intensity' : 'All systems go'}
            </span>
          </div>

          {/* Readiness Grid */}
          <div className="p-5 grid grid-cols-2 gap-3">
            {readinessItems.map((item) => (
              <div key={item.label} className="mavr-card p-3">
                <div className="flex items-center gap-1.5 mb-2">
                  <item.icon className={`w-3.5 h-3.5 ${item.color}`} />
                  <span className="text-xs text-muted-foreground">{item.label}</span>
                </div>
                <p className={`font-display text-xl font-bold ${item.color}`}>{item.value}<span className="text-xs text-muted-foreground">/{item.max}</span></p>
              </div>
            ))}
          </div>

          {/* Session Compliance */}
          <div className="px-5 pb-4">
            <div className="mavr-card p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <ClipboardCheck className="w-4 h-4 text-primary" />
                  <span className="text-xs text-muted-foreground">Session Compliance</span>
                </div>
                <span className="font-display font-bold text-sm">{complianceScore}%</span>
              </div>
              <div className="h-2 bg-secondary rounded-full overflow-hidden mb-2">
                <motion.div
                  className="h-full rounded-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${complianceScore}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
              <p className="text-[10px] text-muted-foreground">{sessionsDone}/{sessionsPlanned} sessions completed this cycle</p>
            </div>
          </div>

          {/* Input Form - Professional Input */}
          <div className="px-5 pb-4">
            <h4 className="font-display font-semibold text-xs uppercase tracking-wider text-muted-foreground mb-3">Daily Readiness Input</h4>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-xs text-muted-foreground">Fatigue Level</label>
                  <span className="text-xs font-display font-bold">{fatigue}/10</span>
                </div>
                <Slider value={[fatigue]} onValueChange={([v]) => setFatigue(v)} max={10} step={1} className="w-full" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-xs text-muted-foreground">Muscle Soreness</label>
                  <span className="text-xs font-display font-bold">{soreness}/10</span>
                </div>
                <Slider value={[soreness]} onValueChange={([v]) => setSoreness(v)} max={10} step={1} className="w-full" />
              </div>
              <div>
                <div className="flex justify-between mb-1">
                  <label className="text-xs text-muted-foreground">Motivation</label>
                  <span className="text-xs font-display font-bold">{motivation}/10</span>
                </div>
                <Slider value={[motivation]} onValueChange={([v]) => setMotivation(v)} max={10} step={1} className="w-full" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground block mb-1">Resting Heart Rate (optional)</label>
                <Input value={rhr} onChange={(e) => setRhr(e.target.value)} placeholder="e.g. 58 bpm" className="bg-secondary border-border h-8 text-sm" />
              </div>
              <div>
                <label className="text-xs text-muted-foreground block mb-1">Coach/Self Notes</label>
                <Input value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Session feedback, adjustments..." className="bg-secondary border-border h-8 text-sm" />
              </div>
            </div>
          </div>

          {/* Performance Trend */}
          <div className="px-5 pb-5">
            <div className="mavr-card p-4">
              <div className="flex items-center gap-2 mb-3">
                <Eye className="w-4 h-4 text-primary" />
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-display">Performance Trend</span>
              </div>
              <div className="flex items-end gap-1 h-16">
                {[65, 72, 68, 80, 75, 82, 78, 85, 88, 82, 90, 85].map((v, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 bg-primary/60 rounded-t-sm"
                    initial={{ height: 0 }}
                    animate={{ height: `${v}%` }}
                    transition={{ delay: i * 0.05, duration: 0.5 }}
                    style={{ opacity: 0.4 + (v / 100) * 0.6 }}
                  />
                ))}
              </div>
              <div className="flex justify-between mt-1 text-[9px] text-muted-foreground">
                <span>12 weeks ago</span>
                <span>Now</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
