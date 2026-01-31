import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface XpBarProps {
  currentXp: number;
  targetXp: number;
  showNumbers?: boolean;
  className?: string;
  height?: 'sm' | 'md' | 'lg';
  showAnimation?: boolean;
  rankName?: string;
}

const XpBar: React.FC<XpBarProps> = ({
  currentXp,
  targetXp,
  showNumbers = true,
  className,
  height = 'md',
  showAnimation = true,
  rankName,
}) => {
  // Calculate percentage
  const percentage = targetXp > 0 ? Math.min((currentXp / targetXp) * 100, 100) : 100;
  
  // Height classes
  const heightClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
  };
  
  return (
    <div className={className}>
      {showNumbers && (
        <div className="flex justify-between text-sm mb-2">
          <span className="font-medium text-foreground/80">{rankName || 'Current Level'}</span>
          <span className="font-bold text-cyan-400 text-glow">
            {currentXp.toLocaleString()} / {targetXp.toLocaleString()} XP
          </span>
        </div>
      )}
      <div className={cn(
        'w-full bg-slate-800/60 rounded-full overflow-hidden relative border border-cyan-500/20',
        heightClasses[height],
        'shadow-inner'
      )}>
        {/* Glow effect underneath */}
        <div 
          className="absolute inset-0 blur-sm opacity-60"
          style={{ 
            background: `linear-gradient(90deg, rgb(0, 180, 255), rgb(0, 220, 255), rgb(100, 200, 255))`,
            width: `${percentage}%`
          }}
        />
        {showAnimation ? (
          <motion.div
            className="h-full relative rounded-full overflow-hidden"
            initial={{ width: 0 }}
            animate={{ width: `${percentage}%` }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          >
            {/* Main gradient bar - Blue glow theme */}
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-400 to-cyan-400" />
            {/* Shimmer effect */}
            <div className="absolute inset-0 shimmer" />
            {/* Top shine */}
            <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/40 to-transparent" />
          </motion.div>
        ) : (
          <div
            className="h-full relative rounded-full overflow-hidden"
            style={{ width: `${percentage}%` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-400 to-cyan-400" />
            <div className="absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/40 to-transparent" />
          </div>
        )}
      </div>
      {/* Percentage indicator */}
      <div className="flex justify-end mt-1">
        <span className="text-xs text-muted-foreground">{Math.round(percentage)}% to next rank</span>
      </div>
    </div>
  );
};

export default XpBar;
