import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from './GlassCard';
import { getRankDisplayInfo } from '@/lib/ranks';
import { Sparkles, Check, Crown, Zap, Target } from 'lucide-react';

const LevelUpModal: React.FC = () => {
  const { isLevelUpModalOpen, closeLevelUpModal, newRank, user } = useAppContext();
  
  useEffect(() => {
    if (isLevelUpModalOpen) {
      // Play sound effect (optional)
      const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-achievement-bell-600.mp3');
      audio.volume = 0.5;
      audio.play().catch(() => {
        // Handle potential autoplay restrictions silently
      });
    }
  }, [isLevelUpModalOpen]);
  
  if (!user) return null;
  
  const rankInfo = getRankDisplayInfo(user.selectedRankSystem, newRank);
  
  // Get a simpler rank display for the badge
  const rankDisplay = newRank.charAt(0);
  
  // Rank colors
  const rankColors: Record<string, string> = {
    'E': 'from-gray-500 to-gray-600',
    'D': 'from-green-500 to-green-600',
    'C': 'from-blue-500 to-blue-600',
    'B': 'from-purple-500 to-purple-600',
    'A': 'from-orange-500 to-orange-600',
    'S': 'from-red-500 to-red-600',
    'N': 'from-yellow-400 to-amber-500',
  };
  
  const currentRankColor = rankColors[rankDisplay] || 'from-primary to-secondary';
  
  return (
    <AnimatePresence>
      {isLevelUpModalOpen && (
        <motion.div
          className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Background particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-primary/50 rounded-full"
                initial={{ 
                  x: Math.random() * window.innerWidth, 
                  y: window.innerHeight + 20,
                  opacity: 0 
                }}
                animate={{ 
                  y: -20, 
                  opacity: [0, 1, 0],
                }}
                transition={{ 
                  duration: 2 + Math.random() * 2, 
                  repeat: Infinity,
                  delay: Math.random() * 2 
                }}
              />
            ))}
          </div>
          
          <GlassCard variant="glow" className="max-w-lg w-full mx-4 p-8 relative overflow-hidden">
            {/* Glow effects */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/30 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-secondary/30 rounded-full blur-3xl" />
            
            <motion.div 
              className="text-center relative"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              {/* Crown icon */}
              <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="mb-4"
              >
                <Crown className="h-12 w-12 text-yellow-500 mx-auto" />
              </motion.div>
              
              {/* Rank badge */}
              <motion.div 
                className={`mx-auto h-28 w-28 rounded-3xl bg-gradient-to-br ${currentRankColor} flex items-center justify-center text-white font-bold text-5xl mb-6 shadow-2xl relative`}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ 
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                  delay: 0.4
                }}
              >
                {rankDisplay}
                <motion.div 
                  className="absolute -top-2 -right-2"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 1, repeat: Infinity }}
                >
                  <Sparkles className="h-8 w-8 text-yellow-400" />
                </motion.div>
              </motion.div>
              
              <motion.h2 
                className="text-4xl font-bold gradient-text mb-3"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                RANK UP!
              </motion.h2>
              
              <motion.p 
                className="text-xl text-foreground/80 mb-8"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                You've advanced to <span className="text-primary font-bold">{newRank}</span>
              </motion.p>
              
              <motion.div 
                className="bg-foreground/5 rounded-2xl p-6 mb-8 border border-foreground/10"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <h3 className="text-foreground font-bold mb-4 text-lg flex items-center justify-center gap-2">
                  <Zap className="h-5 w-5 text-primary" />
                  New Abilities Unlocked
                </h3>
                <ul className="text-foreground/80 space-y-3">
                  {[
                    { icon: Target, text: 'Increased XP rewards from tasks', delay: 0.8 },
                    { icon: Sparkles, text: 'Access to harder missions', delay: 0.9 },
                    { icon: Crown, text: 'New mentor insights available', delay: 1.0 },
                  ].map((item, index) => (
                    <motion.li 
                      key={index}
                      className="flex items-center gap-3 bg-primary/5 rounded-lg px-4 py-2"
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: item.delay }}
                    >
                      <div className="h-6 w-6 rounded-full bg-primary/20 flex items-center justify-center">
                        <Check className="h-4 w-4 text-primary" />
                      </div>
                      <span>{item.text}</span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
              
              <motion.button 
                className="w-full py-4 bg-gradient-to-r from-primary via-purple-500 to-secondary text-white rounded-2xl font-bold text-lg shadow-lg btn-shine"
                onClick={closeLevelUpModal}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 1.1 }}
                whileHover={{ scale: 1.02, boxShadow: '0 0 30px rgba(59, 130, 246, 0.5)' }}
                whileTap={{ scale: 0.98 }}
              >
                Continue Your Journey
              </motion.button>
            </motion.div>
          </GlassCard>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LevelUpModal;
