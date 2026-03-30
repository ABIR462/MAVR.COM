import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface Props {
  icon: LucideIcon;
  label: string;
  value: string;
  color: string;
  delay: number;
}

export default function DashboardCard({ icon: Icon, label, value, color, delay }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay }}
      whileHover={{ scale: 1.03 }}
      className="mavr-card-hover p-4 cursor-default"
    >
      <Icon className={`w-5 h-5 ${color} mb-2 animate-icon-bounce`} />
      <p className="font-display font-bold text-lg capitalize">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </motion.div>
  );
}
