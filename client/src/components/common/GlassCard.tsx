import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'light' | 'dark' | 'glow' | 'gradient';
  animate?: boolean;
  hover?: boolean;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className,
  variant = 'default',
  animate = false,
  hover = true,
  onClick,
}) => {
  const baseStyles = "rounded-2xl backdrop-blur-xl border transition-all duration-300";
  
  const variantStyles = {
    default: "bg-slate-900/40 border-cyan-500/15 shadow-lg hover:border-cyan-400/30 hover:bg-slate-900/50 hover:shadow-cyan-500/10",
    light: "bg-slate-800/30 border-cyan-500/20 shadow-md hover:border-cyan-400/40 hover:bg-slate-800/40",
    dark: "bg-slate-950/50 border-cyan-500/10 shadow-xl hover:border-cyan-400/20 hover:bg-slate-950/60",
    glow: "bg-cyan-500/5 border-cyan-400/30 shadow-lg shadow-cyan-500/15 hover:border-cyan-400/50 hover:shadow-cyan-500/25 glow-primary",
    gradient: "bg-gradient-to-br from-slate-900/50 to-slate-800/30 border-cyan-500/20 shadow-lg hover:from-slate-900/60 hover:to-slate-800/40 hover:border-cyan-400/40",
  };

  const hoverStyles = hover ? "hover:shadow-xl hover:-translate-y-0.5" : "";
  const clickableStyles = onClick ? "cursor-pointer active:scale-[0.99]" : "";
  
  const CardComponent = animate ? motion.div : 'div';
  
  const animationProps = animate
    ? {
        initial: { opacity: 0, y: 20, scale: 0.98 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.4, ease: "easeOut" },
        whileHover: hover ? { scale: 1.01 } : {},
      }
    : {};
  
  return (
    <CardComponent
      className={cn(baseStyles, variantStyles[variant], hoverStyles, clickableStyles, className)}
      onClick={onClick}
      {...animationProps}
    >
      {children}
    </CardComponent>
  );
};

export default GlassCard;
