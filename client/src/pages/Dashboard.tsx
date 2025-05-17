import React, { useEffect } from 'react';
import { useLocation } from 'wouter';
import PageLayout from '@/components/layout/PageLayout';
import StatCards from '@/components/dashboard/StatCards';
import DailyMissionsList from '@/components/dashboard/DailyMissionsList';
import MentorMessages from '@/components/dashboard/MentorMessages';
import UserProfileCard from '@/components/dashboard/UserProfileCard';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from '@/components/common/GlassCard';
import { Button } from '@/components/ui/button';
import { UserPlus, ArrowRight } from 'lucide-react';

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
      <div className="min-h-screen flex items-center justify-center bg-background">
        <GlassCard className="max-w-md p-8 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Welcome to Solo Leveling System</h1>
          <p className="text-muted-foreground mb-6">
            Create your profile to start your personal development journey.
          </p>
          <Button 
            onClick={() => setLocation('/setup')}
            className="bg-gradient-to-r from-primary to-secondary text-white w-full font-medium"
          >
            <UserPlus className="h-4 w-4 mr-2" />
            Create Your Profile
          </Button>
        </GlassCard>
      </div>
    );
  }

  return (
    <PageLayout 
      title={`Welcome back, ${user.displayName || 'Hunter'}!`}
      subtitle="Let's continue your personal growth journey today"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Stats and Current Tasks */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stats Cards */}
          <StatCards />
          
          {/* Daily Missions */}
          <DailyMissionsList />
          
          {/* Additional Links */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <GlassCard className="p-4 hover:bg-foreground/5 transition-colors cursor-pointer" onClick={() => setLocation('/missions')}>
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-medium text-foreground">More Missions</h3>
                  <p className="text-sm text-muted-foreground mt-1">View all available tasks</p>
                </div>
                <ArrowRight className="h-5 w-5 text-primary" />
              </div>
            </GlassCard>
            
            <GlassCard className="p-4 hover:bg-foreground/5 transition-colors cursor-pointer" onClick={() => setLocation('/logbook')}>
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-medium text-foreground">My Logbook</h3>
                  <p className="text-sm text-muted-foreground mt-1">View your activity history</p>
                </div>
                <ArrowRight className="h-5 w-5 text-primary" />
              </div>
            </GlassCard>
          </div>
        </div>
        
        {/* Right Column - Rank Progress and Mentor Messages */}
        <div className="space-y-6">
          {/* User Rank Progress */}
          <UserProfileCard />
          
          {/* Mentor Messages */}
          <MentorMessages />
        </div>
      </div>
    </PageLayout>
  );
};

export default Dashboard;
