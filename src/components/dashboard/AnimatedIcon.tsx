import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface Props {
  icon: LucideIcon;
  color?: string;
  size?: number;
  animation?: 'pulse' | 'bounce' | 'spin' | 'shake' | 'glow';
  className?: string;
  onClick?: () => void;
}

const animations = {
  pulse: {
    animate: { scale: [1, 1.15, 1] },
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
  },
  bounce: {
    animate: { y: [0, -4, 0] },
    transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' },
  },
  spin: {
    animate: { rotate: [0, 360] },
    transition: { duration: 8, repeat: Infinity, ease: 'linear' },
  },
  shake: {
    animate: { rotate: [0, -8, 8, -8, 0] },
    transition: { duration: 0.6, repeat: Infinity, repeatDelay: 3 },
  },
  glow: {
    animate: { opacity: [0.6, 1, 0.6] },
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
  },
};

export default function AnimatedIcon({ icon: Icon, color = 'text-primary', size = 20, animation = 'pulse', className = '', onClick }: Props) {
  const anim = animations[animation];

  return (
    <motion.div
      animate={anim.animate}
      transition={anim.transition}
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
      className={`inline-flex items-center justify-center cursor-pointer ${className}`}
      onClick={onClick}
    >
      <Icon className={color} style={{ width: size, height: size }} />
    </motion.div>
  );
}
