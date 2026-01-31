import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from '@/components/common/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RankSystemType, ResponseMode, User, PersonalityType } from '@/types';
import { Shield, ChevronRight, User as UserIcon, Sparkles, Crown, Zap, Check } from 'lucide-react';
import { getRankDetails } from '@/lib/ranks';
import { getAllPersonalityTypes } from '@/lib/mentorMessages';

const UserSetup: React.FC = () => {
  const { user, setUser } = useAppContext();
  const [, setLocation] = useLocation();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [selectedRankSystem, setSelectedRankSystem] = useState<RankSystemType>('type_a');
  const [responseMode, setResponseMode] = useState<ResponseMode>('mixed');
  const [mentorPersonality, setMentorPersonality] = useState<PersonalityType>('friendly');
  
  // If user already exists, redirect to dashboard
  useEffect(() => {
    if (user) {
      setLocation('/');
    }
  }, [user, setLocation]);
  
  const rankSystems = [
    {
      id: 'type_a' as RankSystemType,
      name: 'Solo Leveling Hunter Ranks',
      description: 'E → D → C → B → A → S → National Level Hunter',
      example: 'E-Rank 1 → D-Rank 1 → ... → S-Rank 5 → National Level Hunter',
    },
    {
      id: 'type_b' as RankSystemType,
      name: 'League System',
      description: 'Climb from Bronze to Master with tiered levels',
      example: 'Bronze I → Silver I → Gold I → Diamond I → Master',
    },
    {
      id: 'type_c' as RankSystemType,
      name: 'Level System',
      description: 'Simple level-based progression from Level 1 to 30',
      example: 'Level 1 → Level 2 → ... → Level 30',
    },
  ];
  
  const responseModes = [
    {
      id: 'strict' as ResponseMode,
      name: 'Strict',
      description: 'Focus on discipline and high standards'
    },
    {
      id: 'friendly' as ResponseMode, 
      name: 'Friendly',
      description: 'Encouraging and supportive feedback'
    },
    {
      id: 'mixed' as ResponseMode,
      name: 'Mixed',
      description: 'Balanced feedback style (recommended)'
    },
    {
      id: 'silent' as ResponseMode,
      name: 'Silent Observer',
      description: 'Minimal feedback, just track progress'
    },
  ];

  const mentorPersonalities = getAllPersonalityTypes();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (name.trim() === '') return;
    
    // Initialize user and get rank details
    const rankDetails = getRankDetails(selectedRankSystem);
    
    const newUser: User = {
      id: '1',
      displayName: name,
      selectedRankSystem,
      currentRank: rankDetails.currentRank,
      currentXp: 0,
      responseMode,
      targetXp: rankDetails.targetXp,
      mentorPersonality,
    };
    
    setUser(newUser);
    setLocation('/');
  };

  const nextStep = () => {
    if (step === 1 && name.trim() === '') return;
    setStep(step + 1);
  };

  const prevStep = () => {
    setStep(step - 1);
  };
  
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background animated-gradient p-4">
      {/* Background particles - Blue glow */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-cyan-400/40 rounded-full"
            style={{ boxShadow: '0 0 10px rgba(0, 180, 255, 0.5)' }}
            initial={{ 
              x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000), 
              y: (typeof window !== 'undefined' ? window.innerHeight : 800) + 20,
              opacity: 0 
            }}
            animate={{ 
              y: -20, 
              opacity: [0, 0.7, 0],
            }}
            transition={{ 
              duration: 4 + Math.random() * 3, 
              repeat: Infinity,
              delay: Math.random() * 3 
            }}
          />
        ))}
      </div>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-8 text-center relative z-10"
      >
        <motion.div 
          className="flex justify-center mb-5"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
        >
          <div className="p-4 rounded-2xl bg-cyan-500/10 glow-intense">
            <Shield className="h-16 w-16 text-cyan-400" />
          </div>
        </motion.div>
        <h1 className="text-4xl font-bold gradient-text text-glow mb-3">
          Solo Leveling System
        </h1>
        <p className="text-lg text-muted-foreground">
          {step === 1 && "Create your profile to begin your journey"}
          {step === 2 && "Choose your rank progression system"}
          {step === 3 && "Select your mentor personality"}
        </p>
        
        {/* Step indicator - Blue glow theme */}
        <div className="flex justify-center gap-3 mt-6">
          {[1, 2, 3].map((s) => (
            <motion.div
              key={s}
              className={`flex items-center justify-center transition-all duration-300 ${
                s === step 
                  ? 'w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 text-white font-bold shadow-lg glow-primary' 
                  : s < step 
                    ? 'w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400' 
                    : 'w-10 h-10 rounded-xl bg-slate-800/50 text-muted-foreground border border-cyan-500/20'
              }`}
              whileHover={{ scale: 1.1 }}
            >
              {s < step ? <Check className="h-5 w-5" /> : s}
            </motion.div>
          ))}
        </div>
      </motion.div>
      
      <GlassCard variant="glow" className="w-full max-w-lg p-8 relative z-10">
        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {/* Step 1: Name and Response Mode */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="space-y-6"
              >
                <div>
                  <Label htmlFor="name" className="text-foreground text-lg font-medium flex items-center gap-2">
                    <UserIcon className="h-5 w-5 text-primary" />
                    What's your name, Hunter?
                  </Label>
                  <div className="mt-3 relative">
                    <Input
                      id="name"
                      placeholder="Enter your name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="h-14 text-lg bg-slate-900/50 border-cyan-500/30 focus:border-cyan-400 pl-4"
                      required
                    />
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    This is how your mentor will address you
                  </p>
                </div>
                
                <div>
                  <Label className="text-foreground text-lg font-medium mb-4 flex items-center gap-2">
                    <Zap className="h-5 w-5 text-cyan-400" />
                    Choose mentor response mode
                  </Label>
                  <div className="grid grid-cols-2 gap-3 mt-3">
                    {responseModes.map((mode) => (
                      <motion.div
                        key={mode.id}
                        className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                          responseMode === mode.id
                            ? 'border-cyan-400 bg-cyan-500/10 shadow-lg glow-primary'
                            : 'border-cyan-500/20 hover:border-cyan-400/50 hover:bg-cyan-500/5'
                        }`}
                        onClick={() => setResponseMode(mode.id)}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            responseMode === mode.id ? 'border-cyan-400 bg-cyan-400' : 'border-muted-foreground'
                          }`}>
                            {responseMode === mode.id && <Check className="h-2.5 w-2.5 text-white" />}
                          </div>
                          <span className="font-bold text-foreground">{mode.name}</span>
                        </div>
                        <p className="mt-2 text-xs text-muted-foreground">{mode.description}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <Button
                  type="button"
                  onClick={nextStep}
                  className="w-full h-14 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-400 text-white font-bold text-lg btn-shine glow-primary"
                  disabled={name.trim() === ''}
                >
                  Next Step
                  <ChevronRight className="h-5 w-5 ml-2" />
                </Button>
              </motion.div>
            )}
            
            {/* Step 2: Rank System */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="space-y-6"
              >
                <div>
                  <Label className="text-foreground text-lg font-medium mb-4 flex items-center gap-2">
                    <Crown className="h-5 w-5 text-cyan-400" />
                    Select your rank progression system
                  </Label>
                  <div className="space-y-3 mt-3">
                    {rankSystems.map((system, index) => (
                      <motion.div
                        key={system.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                          selectedRankSystem === system.id
                            ? 'border-cyan-400 bg-cyan-500/10 shadow-lg glow-primary'
                            : 'border-cyan-500/20 hover:border-cyan-400/50 hover:bg-cyan-500/5'
                        }`}
                        onClick={() => setSelectedRankSystem(system.id)}
                        whileHover={{ scale: 1.01 }}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            selectedRankSystem === system.id ? 'border-cyan-400 bg-cyan-400' : 'border-muted-foreground'
                          }`}>
                            {selectedRankSystem === system.id && <Check className="h-3 w-3 text-white" />}
                          </div>
                          <span className="font-bold text-foreground text-lg">{system.name}</span>
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">{system.description}</p>
                        <p className="mt-2 text-xs font-mono text-cyan-400 bg-cyan-500/10 rounded-lg px-3 py-1.5 inline-block">{system.example}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    className="flex-1 h-12 font-bold border-cyan-500/30 hover:bg-cyan-500/10"
                  >
                    Back
                  </Button>
                  <Button
                    type="button"
                    onClick={nextStep}
                    className="flex-1 h-12 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-400 text-white font-bold btn-shine glow-primary"
                  >
                    Next Step
                    <ChevronRight className="h-5 w-5 ml-2" />
                  </Button>
                </div>
              </motion.div>
            )}
            
            {/* Step 3: Mentor Personality */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                className="space-y-6"
              >
                <div>
                  <Label className="text-foreground text-lg font-medium mb-4 flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-cyan-400" />
                    Choose your mentor personality
                  </Label>
                  <div className="space-y-3 max-h-[350px] overflow-y-auto pr-2 mt-3">
                    {mentorPersonalities.map((mentor, index) => (
                      <motion.div
                        key={mentor.type}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`border-2 rounded-xl p-4 cursor-pointer transition-all duration-300 ${
                          mentorPersonality === mentor.type
                            ? 'border-cyan-400 bg-cyan-500/10 shadow-lg glow-primary'
                            : 'border-cyan-500/20 hover:border-cyan-400/50 hover:bg-cyan-500/5'
                        }`}
                        onClick={() => setMentorPersonality(mentor.type)}
                        whileHover={{ scale: 1.01 }}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            mentorPersonality === mentor.type ? 'border-cyan-400 bg-cyan-400' : 'border-muted-foreground'
                          }`}>
                            {mentorPersonality === mentor.type && <Check className="h-3 w-3 text-white" />}
                          </div>
                          <span className="text-2xl">{mentor.icon}</span>
                          <span className="font-bold text-foreground text-lg">{mentor.name}</span>
                        </div>
                        <p className="mt-2 text-sm text-muted-foreground">{mentor.description}</p>
                        <p className="mt-2 text-xs text-cyan-400 font-medium">Best for: {mentor.bestFor}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={prevStep}
                    className="flex-1 h-12 font-bold border-cyan-500/30 hover:bg-cyan-500/10"
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="flex-1 h-12 bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-400 text-white font-bold btn-shine glow-intense"
                  >
                    Begin Your Journey
                    <Sparkles className="h-5 w-5 ml-2" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      </GlassCard>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-sm text-muted-foreground text-center relative z-10"
      >
        Your data is stored locally in your browser.
        <br />
        You can change these settings later.
      </motion.p>
    </div>
  );
};

export default UserSetup;
