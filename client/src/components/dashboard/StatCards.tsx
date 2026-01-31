import React from 'react';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from '@/components/common/GlassCard';
import { CheckCircle2, Award, TrendingUp, Zap, Target, Trophy } from 'lucide-react';

const StatCards: React.FC = () => {
  const { tasks, completedTasks, progressData, user } = useAppContext();
  
  // Calculate tasks completed today
  const today = format(new Date(), 'yyyy-MM-dd');
  const todayProgressData = progressData.find(item => item.date === today);
  const tasksCompletedToday = todayProgressData?.tasksCompleted || 0;
  
  // Calculate XP gained today
  const xpGainedToday = todayProgressData?.xpGained || 0;
  
  // Calculate remaining XP needed for next level
  const remainingXp = user ? user.targetXp - user.currentXp : 0;
  
  const stats = [
    {
      title: 'Active Missions',
      value: tasks.length,
      icon: Target,
      iconColor: 'text-blue-400',
      bgColor: 'from-blue-500/20 to-blue-600/5',
      borderColor: 'border-blue-500/30',
      change: '+' + tasksCompletedToday + ' completed today',
      trend: 'up',
    },
    {
      title: 'Total XP',
      value: user?.currentXp || 0,
      icon: Zap,
      iconColor: 'text-purple-400',
      bgColor: 'from-purple-500/20 to-purple-600/5',
      borderColor: 'border-purple-500/30',
      change: '+' + xpGainedToday + ' XP today',
      trend: 'up',
    },
    {
      title: 'Missions Cleared',
      value: completedTasks.length,
      icon: Trophy,
      iconColor: 'text-emerald-400',
      bgColor: 'from-emerald-500/20 to-emerald-600/5',
      borderColor: 'border-emerald-500/30',
      change: remainingXp + ' XP to rank up',
      trend: 'neutral',
    }
  ];
  
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <GlassCard 
              className={`p-5 bg-gradient-to-br ${stat.bgColor} border ${stat.borderColor} relative overflow-hidden group`}
              hover={true}
            >
              {/* Background decoration */}
              <div className="absolute -right-4 -top-4 w-24 h-24 rounded-full bg-gradient-to-br from-white/5 to-transparent blur-2xl group-hover:scale-150 transition-transform duration-500" />
              
              <div className="flex items-start justify-between relative">
                <div className="space-y-1">
                  <p className="text-muted-foreground text-sm font-medium tracking-wide uppercase">{stat.title}</p>
                  <motion.h3 
                    className="text-3xl font-bold text-foreground"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 + index * 0.1 }}
                  >
                    {stat.value.toLocaleString()}
                  </motion.h3>
                </div>
                <div className={`p-3 rounded-xl bg-background/50 backdrop-blur-sm shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className={`h-6 w-6 ${stat.iconColor}`} />
                </div>
              </div>
              <div className="mt-4 flex items-center text-sm">
                <span className={`flex items-center font-medium ${
                  stat.trend === 'up' 
                    ? 'text-green-400' 
                    : stat.trend === 'down' 
                      ? 'text-red-400' 
                      : 'text-muted-foreground'
                }`}>
                  {stat.trend === 'up' && (
                    <TrendingUp className="h-4 w-4 mr-1.5" />
                  )}
                  {stat.change}
                </span>
              </div>
            </GlassCard>
          </motion.div>
        );
      })}
    </div>
  );
};

export default StatCards;
