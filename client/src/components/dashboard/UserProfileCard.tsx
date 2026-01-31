import React from 'react';
import { motion } from 'framer-motion';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from '@/components/common/GlassCard';
import XpBar from '@/components/common/XpBar';
import { getRankDisplayInfo, getRankSystemInfo } from '@/lib/ranks';
import { Shield, Crown, Zap, Check, ChevronRight } from 'lucide-react';

const UserProfileCard: React.FC = () => {
  const { user } = useAppContext();
  
  if (!user) return null;
  
  const rankInfo = getRankDisplayInfo(user.selectedRankSystem, user.currentRank);
  const systemInfo = getRankSystemInfo(user.selectedRankSystem);
  
  // Get the first letter of rank for the badge
  const rankLetter = user.currentRank.charAt(0);
  
  // Rank colors for Solo Leveling theme
  const rankColors: Record<string, string> = {
    'E': 'from-gray-600 to-gray-700',
    'D': 'from-orange-600 to-orange-700',
    'C': 'from-purple-600 to-purple-700',
    'B': 'from-green-600 to-green-700',
    'A': 'from-red-600 to-red-700',
    'S': 'from-yellow-500 to-amber-600',
    'N': 'from-cyan-400 to-blue-600', // National Level
  };
  
  // Solo Leveling Hunter Ranks with proper labels
  const soloLevelingRanks = [
    { tier: 'E', label: 'E-Rank', glow: 'shadow-gray-500/50' },
    { tier: 'D', label: 'D-Rank', glow: 'shadow-orange-500/50' },
    { tier: 'C', label: 'C-Rank', glow: 'shadow-purple-500/50' },
    { tier: 'B', label: 'B-Rank', glow: 'shadow-green-500/50' },
    { tier: 'A', label: 'A-Rank', glow: 'shadow-red-500/50' },
    { tier: 'S', label: 'S-Rank', glow: 'shadow-yellow-500/50' },
    { tier: 'N', label: 'National', glow: 'shadow-cyan-400/70' },
  ];
  
  const currentRankColor = rankColors[rankLetter] || rankColors['E'];
  
  return (
    <GlassCard variant="glow" className="p-6 relative overflow-hidden">
      {/* Background glow effect */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl" />
      
      <div className="relative">
        <div className="flex items-center gap-2 mb-5">
          <Crown className="h-5 w-5 text-cyan-400" />
          <h2 className="text-lg font-bold text-cyan-400">Rank Progress</h2>
        </div>
        
        <div className="flex items-center space-x-4 mb-6">
          <motion.div 
            whileHover={{ scale: 1.1, rotate: 5 }}
            className={`h-16 w-16 rounded-full bg-gradient-to-br ${currentRankColor} flex items-center justify-center text-white font-bold text-2xl shadow-lg relative border-2 border-cyan-400/30`}
          >
            {rankLetter}
            <div className="absolute -bottom-1 -right-1">
              <Shield className="h-5 w-5 text-cyan-400 drop-shadow-lg" />
            </div>
          </motion.div>
          <div>
            <div className="text-white font-bold text-xl">{user.currentRank}</div>
            <div className="text-sm text-cyan-400">{systemInfo.name}</div>
            <div className="text-xs text-cyan-300/70 mt-0.5">{rankInfo.description}</div>
          </div>
        </div>
        
        <div className="mb-6">
          <XpBar 
            currentXp={user.currentXp} 
            targetXp={user.targetXp} 
            rankName={`Progress to next level`}
            showAnimation={true}
            height="lg"
          />
        </div>
        
        <div className="grid grid-cols-7 gap-1.5 mb-6">
          {soloLevelingRanks.map((rankData, index) => {
            const isCurrentRank = user.currentRank.startsWith('National') 
              ? rankData.tier === 'N' 
              : user.currentRank.charAt(0) === rankData.tier;
            const tierOrder = { 'E': 0, 'D': 1, 'C': 2, 'B': 3, 'A': 4, 'S': 5, 'N': 6 };
            const currentTierIndex = user.currentRank.startsWith('National') ? 6 : tierOrder[user.currentRank.charAt(0) as keyof typeof tierOrder] || 0;
            const isPastRank = index < currentTierIndex;
            
            return (
              <motion.div 
                className="text-center" 
                key={rankData.tier}
                whileHover={{ scale: 1.1 }}
              >
                <div 
                  className={`h-10 w-10 mx-auto rounded-full flex items-center justify-center text-white font-bold text-sm transition-all duration-300 ${
                    isCurrentRank
                      ? `bg-gradient-to-br ${rankColors[rankData.tier]} shadow-lg ${rankData.glow} ring-2 ring-white/30`
                      : isPastRank
                        ? `bg-gradient-to-br ${rankColors[rankData.tier]} opacity-60`
                        : 'bg-slate-700/50 text-slate-400'
                  }`}
                >
                  {rankData.tier}
                </div>
                <div className={`text-[10px] mt-1 font-medium ${
                  isCurrentRank 
                    ? 'text-cyan-400' 
                    : isPastRank
                      ? 'text-cyan-400/60'
                      : 'text-slate-500'
                }`}>
                  {rankData.label}
                </div>
              </motion.div>
            );
          })}
        </div>
        
        <div className="border-t border-cyan-500/20 pt-5">
          <div className="flex items-center gap-2 text-cyan-400/70 text-sm mb-3">
            <Zap className="h-4 w-4" />
            <span className="font-medium">Next rank benefits:</span>
          </div>
          <div className="space-y-2.5">
            <div className="flex items-center text-white text-sm bg-cyan-500/10 rounded-lg px-3 py-2 border border-cyan-500/20">
              <div className="h-5 w-5 rounded-full bg-cyan-500/20 flex items-center justify-center mr-3">
                <Check className="h-3 w-3 text-cyan-400" />
              </div>
              <span>Unlock higher XP rewards</span>
              <ChevronRight className="h-4 w-4 text-cyan-400/50 ml-auto" />
            </div>
            <div className="flex items-center text-white text-sm bg-cyan-500/10 rounded-lg px-3 py-2 border border-cyan-500/20">
              <div className="h-5 w-5 rounded-full bg-cyan-500/20 flex items-center justify-center mr-3">
                <Check className="h-3 w-3 text-cyan-400" />
              </div>
              <span>Access harder missions</span>
              <ChevronRight className="h-4 w-4 text-cyan-400/50 ml-auto" />
            </div>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

export default UserProfileCard;
