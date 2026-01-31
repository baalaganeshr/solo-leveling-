import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import PageLayout from '@/components/layout/PageLayout';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from '@/components/common/GlassCard';
import { Button } from '@/components/ui/button';
import { 
  Sparkles, 
  Target, 
  Flame, 
  Trophy, 
  Zap, 
  Brain,
  Heart,
  Shield,
  Sword,
  RefreshCw,
  Quote,
  BookOpen,
  Lightbulb,
  Rocket
} from 'lucide-react';
import { getMentorPersonalityInfo, generateMotivationalQuote, mentorQuotes } from '@/lib/mentorMessages';

// Unstoppable mindset tips
const unstoppableTips = [
  {
    icon: Flame,
    title: "Embrace Discomfort",
    description: "Growth happens outside your comfort zone. Every challenge you face is building the person you're meant to become.",
    color: "text-orange-500",
    bgColor: "bg-orange-500/10",
  },
  {
    icon: Target,
    title: "Set Non-Negotiables",
    description: "Create daily habits that you never skip. These become the foundation of your unstoppable routine.",
    color: "text-blue-500",
    bgColor: "bg-blue-500/10",
  },
  {
    icon: Brain,
    title: "Master Your Mind",
    description: "Your thoughts shape your reality. Train your mind to focus on solutions, not problems.",
    color: "text-purple-500",
    bgColor: "bg-purple-500/10",
  },
  {
    icon: Shield,
    title: "Build Resilience",
    description: "Failures are not setbacks—they're setups for comebacks. Every 'no' brings you closer to 'yes'.",
    color: "text-green-500",
    bgColor: "bg-green-500/10",
  },
  {
    icon: Zap,
    title: "Take Massive Action",
    description: "Ideas without action are worthless. Execute relentlessly. Done is better than perfect.",
    color: "text-yellow-500",
    bgColor: "bg-yellow-500/10",
  },
  {
    icon: Heart,
    title: "Protect Your Energy",
    description: "Guard your mental and physical energy. Sleep well, eat well, and surround yourself with positivity.",
    color: "text-red-500",
    bgColor: "bg-red-500/10",
  },
];

// Daily disciplines for becoming unstoppable
const dailyDisciplines = [
  "Wake up early and own your morning",
  "Exercise daily—your body is your weapon",
  "Read for at least 30 minutes",
  "Practice gratitude and visualization",
  "Complete your hardest task first",
  "Limit social media and distractions",
  "Review your goals every single day",
  "Get 7-8 hours of quality sleep",
  "Stay hydrated and eat clean",
  "Reflect on your progress each night",
];

// Mindset mantras
const mindsetMantras = [
  "I am in control of my actions and reactions.",
  "Every day I am getting stronger, smarter, and better.",
  "Obstacles are opportunities in disguise.",
  "I don't stop when I'm tired. I stop when I'm done.",
  "My potential is unlimited. My growth is continuous.",
  "I embrace challenges because they forge my strength.",
  "Success is not given. It is earned through relentless effort.",
  "I am the architect of my own destiny.",
];

const Mentor: React.FC = () => {
  const { user } = useAppContext();
  const [, setLocation] = useLocation();
  const [currentQuote, setCurrentQuote] = useState('');
  const [currentMantra, setCurrentMantra] = useState('');
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    if (!user) {
      setLocation('/setup');
      return;
    }
    
    // Set initial quote
    setCurrentQuote(generateMotivationalQuote(user.mentorPersonality));
    setCurrentMantra(mindsetMantras[Math.floor(Math.random() * mindsetMantras.length)]);
  }, [user, setLocation]);

  if (!user) return null;

  const mentorInfo = getMentorPersonalityInfo(user.mentorPersonality);
  const mentorAllQuotes = mentorQuotes[user.mentorPersonality] || [];

  const refreshQuote = () => {
    if (mentorAllQuotes.length === 0) {
      setCurrentQuote(generateMotivationalQuote(user.mentorPersonality));
      return;
    }
    const newIndex = (quoteIndex + 1) % mentorAllQuotes.length;
    setQuoteIndex(newIndex);
    setCurrentQuote(mentorAllQuotes[newIndex]);
  };

  const refreshMantra = () => {
    const newMantra = mindsetMantras[Math.floor(Math.random() * mindsetMantras.length)];
    setCurrentMantra(newMantra);
  };

  return (
    <PageLayout
      title="Your Mentor"
      subtitle="Guidance, wisdom, and the path to becoming unstoppable"
    >
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-8"
      >
        {/* Mentor Profile Card */}
        <GlassCard variant="glow" className="p-8 relative overflow-hidden">
          {/* Background decoration - Blue glow */}
          <div className="absolute -top-20 -right-20 w-60 h-60 bg-cyan-500/15 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl" />
          
          <div className="relative flex flex-col md:flex-row items-start md:items-center gap-8">
            <motion.div 
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="flex-shrink-0"
            >
              <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-cyan-500 via-blue-500 to-cyan-400 flex items-center justify-center text-6xl shadow-xl glow-intense">
                {mentorInfo.icon}
              </div>
            </motion.div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold gradient-text text-glow mb-3">{mentorInfo.name}</h2>
              <p className="text-lg text-muted-foreground mb-5">{mentorInfo.description}</p>
              <div className="flex flex-wrap gap-4">
                <div className="px-4 py-2 bg-cyan-500/10 rounded-xl border border-cyan-500/30">
                  <span className="text-cyan-400 font-medium text-sm">Tone: </span>
                  <span className="text-foreground text-sm">{mentorInfo.tone}</span>
                </div>
                <div className="px-4 py-2 bg-blue-500/10 rounded-xl border border-blue-500/30">
                  <span className="text-blue-400 font-medium text-sm">Best For: </span>
                  <span className="text-foreground text-sm">{mentorInfo.bestFor}</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Mentor Behavior */}
          <div className="relative mt-8 p-5 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 rounded-2xl border border-cyan-500/20">
            <h3 className="text-sm font-bold text-cyan-400 mb-3 flex items-center uppercase tracking-wider">
              <BookOpen className="h-4 w-4 mr-2" />
              How I Guide You
            </h3>
            <p className="text-foreground text-base leading-relaxed">{mentorInfo.behavior}</p>
          </div>
        </GlassCard>

        {/* Daily Quote from Mentor */}
        <GlassCard className="p-8 bg-gradient-to-br from-cyan-500/15 via-blue-500/10 to-cyan-400/15 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-start justify-between mb-6">
              <h3 className="text-xl font-bold text-foreground flex items-center">
                <Quote className="h-6 w-6 mr-3 text-cyan-400" />
                Message From Your Mentor
              </h3>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={refreshQuote}
                className="border-cyan-500/30 hover:bg-cyan-500/10 hover:border-cyan-400"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                New Quote
              </Button>
            </div>
            <AnimatePresence mode="wait">
              <motion.blockquote
                key={currentQuote}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="text-2xl md:text-3xl font-bold text-foreground italic border-l-4 border-cyan-400 pl-6 py-4"
              >
                "{currentQuote}"
              </motion.blockquote>
            </AnimatePresence>
            <p className="text-right text-cyan-400 font-medium mt-6 text-lg text-glow">— {mentorInfo.name}</p>
          </div>
        </GlassCard>

        {/* How to Become Unstoppable Section */}
        <div>
          <div className="flex items-center mb-6">
            <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 mr-4 glow-primary">
              <Rocket className="h-7 w-7 text-cyan-400" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">How to Become Unstoppable</h2>
              <p className="text-muted-foreground text-sm">Master these principles to unlock your full potential</p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {unstoppableTips.map((tip, index) => (
              <motion.div
                key={tip.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
              >
                <GlassCard variant="gradient" className="p-6 h-full group hover-lift">
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-14 h-14 rounded-2xl ${tip.bgColor} flex items-center justify-center mb-5 shadow-lg`}
                    style={{ boxShadow: '0 0 20px rgba(0, 180, 255, 0.15)' }}
                  >
                    <tip.icon className={`h-7 w-7 ${tip.color}`} />
                  </motion.div>
                  <h3 className="font-bold text-lg text-foreground mb-3 group-hover:text-cyan-400 transition-colors">{tip.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Daily Mantra */}
        <GlassCard className="p-8 bg-gradient-to-r from-cyan-500/10 via-blue-500/5 to-cyan-400/10 relative overflow-hidden">
          <div className="absolute -top-10 -left-10 w-32 h-32 bg-cyan-500/20 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex items-start justify-between mb-6">
              <h3 className="text-xl font-bold text-foreground flex items-center">
                <Sparkles className="h-6 w-6 mr-3 text-cyan-400" />
                Your Daily Mantra
              </h3>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={refreshMantra}
                className="border-cyan-500/30 hover:bg-cyan-500/10 hover:border-cyan-400"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={currentMantra}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="text-center py-8"
              >
                <p className="text-3xl md:text-4xl font-bold gradient-text text-glow leading-tight">
                  {currentMantra}
                </p>
              </motion.div>
            </AnimatePresence>
            <p className="text-center text-sm text-muted-foreground mt-4">
              Repeat this mantra throughout your day to reinforce your unstoppable mindset
            </p>
          </div>
        </GlassCard>

        {/* Daily Disciplines Checklist */}
        <GlassCard variant="dark" className="p-8">
          <h3 className="text-xl font-bold text-foreground mb-6 flex items-center">
            <div className="p-2 rounded-lg bg-cyan-500/20 mr-3">
              <Sword className="h-6 w-6 text-cyan-400" />
            </div>
            The 10 Daily Disciplines of the Unstoppable
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {dailyDisciplines.map((discipline, index) => (
              <motion.div
                key={discipline}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ x: 5 }}
                className="flex items-center gap-4 p-4 bg-cyan-500/5 rounded-xl hover:bg-cyan-500/10 transition-all duration-300 border border-cyan-500/10 hover:border-cyan-400/30 cursor-pointer group"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500/30 to-blue-500/30 flex items-center justify-center group-hover:scale-110 transition-transform glow-primary">
                  <span className="text-base font-bold text-cyan-400">{index + 1}</span>
                </div>
                <p className="text-foreground font-medium">{discipline}</p>
              </motion.div>
            ))}
          </div>
        </GlassCard>

        {/* Motivation Boost */}
        <GlassCard className="p-10 bg-gradient-to-r from-cyan-500/15 via-blue-500/10 to-cyan-400/15 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-slate-950/20" />
          <div className="relative text-center">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              <Trophy className="h-16 w-16 text-cyan-400 mx-auto mb-6 drop-shadow-lg" style={{ filter: 'drop-shadow(0 0 20px rgba(0, 180, 255, 0.5))' }} />
            </motion.div>
            <h3 className="text-3xl font-bold gradient-text text-glow mb-6">Remember, Hunter...</h3>
            <p className="text-xl text-foreground/90 max-w-3xl mx-auto leading-relaxed">
              You are not just completing tasks. You are <span className="text-cyan-400 font-bold">forging yourself</span> into 
              someone extraordinary. Every mission completed, every challenge overcome, every moment of discipline 
              is building the <span className="text-cyan-400 font-bold">unstoppable version of you</span>. 
              The system is your training ground. <span className="text-cyan-400 font-bold">Level up. Rise. Become legendary.</span>
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button 
                onClick={() => setLocation('/missions')}
                className="bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-400 text-white font-bold px-8 py-6 text-lg btn-shine glow-primary"
              >
                <Zap className="h-5 w-5 mr-2" />
                Start a Mission
              </Button>
              <Button 
                variant="outline"
                onClick={() => setLocation('/pomodoro')}
                className="border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/10 px-8 py-6 text-lg font-bold"
              >
                <Lightbulb className="h-5 w-5 mr-2" />
                Focus Session
              </Button>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </PageLayout>
  );
};

export default Mentor;
