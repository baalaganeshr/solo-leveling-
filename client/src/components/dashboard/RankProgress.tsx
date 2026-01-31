import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from '@/components/common/GlassCard';
import XpBar from '@/components/common/XpBar';
import { getRankDisplayInfo, getRankSystemInfo } from '@/lib/ranks';

const RankProgress: React.FC = () => {
  const { user } = useAppContext();
  
  if (!user) return null;
  
  const rankInfo = getRankDisplayInfo(user.selectedRankSystem, user.currentRank);
  const systemInfo = getRankSystemInfo(user.selectedRankSystem);
  
  // Get the first letter of rank for the badge
  const rankLetter = user.currentRank.startsWith('National') ? 'N' : user.currentRank.charAt(0);
  
  // Solo Leveling Hunter Ranks with proper colors
  const soloLevelingRanks = [
    { tier: 'E', label: 'E-Rank', color: 'from-gray-600 to-gray-700', glow: 'shadow-gray-500/50' },
    { tier: 'D', label: 'D-Rank', color: 'from-orange-600 to-orange-700', glow: 'shadow-orange-500/50' },
    { tier: 'C', label: 'C-Rank', color: 'from-purple-600 to-purple-700', glow: 'shadow-purple-500/50' },
    { tier: 'B', label: 'B-Rank', color: 'from-green-600 to-green-700', glow: 'shadow-green-500/50' },
    { tier: 'A', label: 'A-Rank', color: 'from-red-600 to-red-700', glow: 'shadow-red-500/50' },
    { tier: 'S', label: 'S-Rank', color: 'from-yellow-500 to-amber-600', glow: 'shadow-yellow-500/50' },
    { tier: 'N', label: 'National', color: 'from-cyan-400 to-blue-600', glow: 'shadow-cyan-400/70' },
  ];
  
  // Determine rank tiers to display based on the system
  const rankTiers = user.selectedRankSystem === 'type_a' 
    ? soloLevelingRanks.map(r => r.tier)
    : user.selectedRankSystem === 'type_b'
      ? ['Bronze', 'Silver', 'Gold', 'Diamond', 'Master']
      : Array.from({ length: 5 }, (_, i) => `${i + 1}`);
  
  const rankLabels = user.selectedRankSystem === 'type_a'
    ? soloLevelingRanks.map(r => r.label)
    : user.selectedRankSystem === 'type_b'
      ? ['Beginner', 'Intermediate', 'Advanced', 'Expert', 'Master']
      : ['Novice', 'Apprentice', 'Adept', 'Expert', 'Master'];
  
  // Function to check if the rank is current or past
  const isCurrentOrPastRank = (tier: string) => {
    if (user.selectedRankSystem === 'type_a') {
      const tierOrder = { 'E': 0, 'D': 1, 'C': 2, 'B': 3, 'A': 4, 'S': 5, 'N': 6 };
      const currentTier = user.currentRank.startsWith('National') ? 'N' : user.currentRank.charAt(0);
      return tierOrder[tier as keyof typeof tierOrder] <= tierOrder[currentTier as keyof typeof tierOrder];
    } else if (user.selectedRankSystem === 'type_b') {
      const tierOrder = { 'Bronze': 0, 'Silver': 1, 'Gold': 2, 'Diamond': 3, 'Master': 4 };
      const currentTier = user.currentRank.split(' ')[0];
      return tierOrder[tier as keyof typeof tierOrder] <= tierOrder[currentTier as keyof typeof tierOrder];
    } else {
      // For level system
      const currentLevel = parseInt(user.currentRank.replace('Level ', ''));
      return parseInt(tier) <= currentLevel;
    }
  };
  
  // Function to check if this is the current rank
  const isCurrentRank = (tier: string) => {
    if (user.selectedRankSystem === 'type_a') {
      const currentTier = user.currentRank.startsWith('National') ? 'N' : user.currentRank.charAt(0);
      return tier === currentTier;
    } else if (user.selectedRankSystem === 'type_b') {
      const currentTier = user.currentRank.split(' ')[0];
      return tier === currentTier;
    } else {
      // For level system
      const currentLevel = parseInt(user.currentRank.replace('Level ', ''));
      return parseInt(tier) === currentLevel;
    }
  };
  
  return (
    <GlassCard className="p-5">
      <h2 className="text-lg font-semibold text-cyan-400 mb-4 flex items-center gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
          <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
          <path d="M4 22h16" />
          <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
          <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
          <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
        </svg>
        Rank Progress
      </h2>
      
      <div className="flex items-center space-x-4 mb-6">
        <div className="h-16 w-16 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center border-2 border-cyan-400/50 shadow-lg shadow-cyan-500/30">
          <img 
            src="/logo.jpg" 
            alt="Rank" 
            className="w-12 h-12 object-contain"
            style={{ filter: 'invert(1) drop-shadow(0 0 5px rgba(0, 180, 255, 0.8))' }}
          />
        </div>
        <div>
          <div className="text-xl font-bold text-white">{user.currentRank}</div>
          <div className="text-sm text-cyan-400">{systemInfo.name}</div>
          <div className="text-xs text-cyan-300/70">{rankInfo.description}</div>
        </div>
      </div>
      
      <div className="mb-6">
        <XpBar 
          currentXp={user.currentXp} 
          targetXp={user.targetXp} 
          rankName={`Progress to next level`}
          showAnimation={true}
        />
      </div>
      
      {/* Solo Leveling Hunter Ranks Display */}
      <div className={`grid gap-2 mb-6 ${user.selectedRankSystem === 'type_a' ? 'grid-cols-7' : 'grid-cols-5'}`}>
        {rankTiers.map((rank, index) => {
          const isCurrent = isCurrentRank(rank);
          const isPast = !isCurrent && isCurrentOrPastRank(rank);
          const soloRank = user.selectedRankSystem === 'type_a' ? soloLevelingRanks[index] : null;
          
          return (
            <div className="text-center" key={rank}>
              <div 
                className={`h-10 w-10 mx-auto rounded-full flex items-center justify-center text-white font-bold text-sm transition-all duration-300 ${
                  isCurrent && soloRank
                    ? `bg-gradient-to-br ${soloRank.color} shadow-lg ${soloRank.glow} ring-2 ring-white/30`
                    : isCurrent
                      ? 'bg-gradient-to-br from-cyan-500 to-blue-600 shadow-lg shadow-cyan-500/50 ring-2 ring-white/30'
                      : isPast && soloRank
                        ? `bg-gradient-to-br ${soloRank.color} opacity-60`
                        : isPast
                          ? 'bg-cyan-500/40'
                          : 'bg-slate-700/50 text-slate-400'
                }`}
              >
                {user.selectedRankSystem === 'type_c' ? rank : rank.charAt(0)}
              </div>
              <div className={`text-xs mt-1 font-medium ${
                isCurrent 
                  ? 'text-cyan-400' 
                  : isPast
                    ? 'text-cyan-400/60'
                    : 'text-slate-500'
              }`}>
                {rankLabels[index]}
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="border-t border-cyan-500/20 pt-4">
        <div className="text-cyan-400/70 text-sm mb-2 flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          Next rank benefits:
        </div>
        <div className="flex items-center text-white text-sm">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-cyan-400 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          Unlock higher XP rewards
        </div>
        <div className="flex items-center text-white text-sm mt-1.5">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-cyan-400 mr-2" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          Access harder missions
        </div>
      </div>
    </GlassCard>
  );
};

export default RankProgress;
