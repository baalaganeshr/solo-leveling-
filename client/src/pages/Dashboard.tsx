import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion } from 'framer-motion';
import PageLayout from '@/components/layout/PageLayout';
import StatCards from '@/components/dashboard/StatCards';
import DailyMissionsList from '@/components/dashboard/DailyMissionsList';
import MentorMessages from '@/components/dashboard/MentorMessages';
import UserProfileCard from '@/components/dashboard/UserProfileCard';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from '@/components/common/GlassCard';
import { Button } from '@/components/ui/button';
import { UserPlus, ArrowRight, Target, BookOpen, Sparkles } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { user } = useAppContext();
  const [, setLocation] = useLocation();

  // If there is no user, redirect to setup
  useEffect(() => {
    if (!user) {
      setLocation('/setup');
    }
  }, [user, setLocation]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background animated-gradient">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <GlassCard variant="glow" className="max-w-md p-10 text-center">
            <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center glow-intense">
              <Sparkles className="h-10 w-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold gradient-text text-glow mb-4">Welcome to Solo Leveling System</h1>
            <p className="text-muted-foreground mb-8 text-lg">
              Create your profile to start your personal development journey.
            </p>
            <Button 
              onClick={() => setLocation('/setup')}
              className="bg-gradient-to-r from-cyan-500 via-blue-500 to-cyan-400 text-white w-full font-bold py-6 text-lg btn-shine glow-primary"
            >
              <UserPlus className="h-5 w-5 mr-2" />
              Begin Your Journey
            </Button>
          </GlassCard>
        </motion.div>
      </div>
    );
  }

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <PageLayout 
      title={`Welcome back, ${user.displayName || 'Hunter'}!`}
      subtitle="Let's continue your personal growth journey today"
    >
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Left Column - Stats and Current Tasks */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Cards */}
          <motion.div variants={itemVariants}>
            <StatCards />
          </motion.div>
          
          {/* Daily Missions */}
          <motion.div variants={itemVariants}>
            <DailyMissionsList />
          </motion.div>
          
          {/* Additional Links */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <GlassCard 
              variant="gradient"
              className="p-5 cursor-pointer group" 
              onClick={() => setLocation('/missions')}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-primary/20 group-hover:bg-primary/30 transition-colors">
                    <Target className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-lg">More Missions</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">View all available tasks</p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
              </div>
            </GlassCard>
            
            <GlassCard 
              variant="gradient"
              className="p-5 cursor-pointer group" 
              onClick={() => setLocation('/logbook')}
            >
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-secondary/20 group-hover:bg-secondary/30 transition-colors">
                    <BookOpen className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground text-lg">My Logbook</h3>
                    <p className="text-sm text-muted-foreground mt-0.5">View your activity history</p>
                  </div>
                </div>
                <ArrowRight className="h-5 w-5 text-secondary group-hover:translate-x-1 transition-transform" />
              </div>
            </GlassCard>
          </motion.div>
        </div>
        
        {/* Right Column - Rank Progress and Mentor Messages */}
        <div className="space-y-6">
          {/* User Rank Progress */}
          <motion.div variants={itemVariants}>
            <UserProfileCard />
          </motion.div>
          
          {/* Mentor Messages */}
          <motion.div variants={itemVariants}>
            <MentorMessages />
          </motion.div>
        </div>
      </motion.div>
    </PageLayout>
  );
};

export default Dashboard;
