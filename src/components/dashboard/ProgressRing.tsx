import type { LucideIcon } from 'lucide-react';

interface Props {
  label: string;
  current: number;
  target: number;
  unit: string;
  color: string;
  icon: LucideIcon;
}

export default function ProgressRing({ label, current, target, unit, color, icon: Icon }: Props) {
  const pct = Math.min(100, Math.round((current / target) * 100));
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-16 h-16">
        <svg className="w-16 h-16 -rotate-90">
          <circle cx="32" cy="32" r={radius} stroke="hsl(var(--border))" strokeWidth="4" fill="none" />
          <circle
            cx="32" cy="32" r={radius}
            stroke={color}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            style={{ transition: 'stroke-dashoffset 0.8s ease-out' }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon className="w-4 h-4" style={{ color }} />
        </div>
      </div>
      <p className="font-display text-xs font-semibold">{current}{unit && <span className="text-muted-foreground">/{target}{unit}</span>}</p>
      <p className="text-[10px] text-muted-foreground">{label}</p>
    </div>
  );
}
