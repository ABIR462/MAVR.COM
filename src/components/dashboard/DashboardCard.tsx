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
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="mavr-card-hover p-4 cursor-default group"
    >
      <motion.div
        animate={{ y: [0, -3, 0] }}
        transition={{ duration: 2, repeat: Infinity, delay: delay * 5, ease: 'easeInOut' }}
      >
        <Icon className={`w-5 h-5 ${color} mb-2 group-hover:drop-shadow-[0_0_6px_currentColor] transition-all duration-300`} />
      </motion.div>
      <p className="font-display font-bold text-lg capitalize">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </motion.div>
  );
}
