import React, { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import PageLayout from '@/components/layout/PageLayout';
import MissionCard from '@/components/missions/MissionCard';
import MissionFilter from '@/components/missions/MissionFilter';
import TaskForm from '@/components/missions/TaskForm';
import { useAppContext } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { RefreshCw, CheckSquare, Zap, Target, Trophy } from 'lucide-react';
import GlassCard from '@/components/common/GlassCard';

const DailyMissions: React.FC = () => {
  const { user, tasks, completedTasks, completeTask, resetTasks } = useAppContext();
  const [, setLocation] = useLocation();
  const [viewMode, setViewMode] = useState<'active' | 'completed'>('active');
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);
  
  // If there is no user, redirect to setup
  useEffect(() => {
    if (!user) {
      setLocation('/setup');
    }
  }, [user, setLocation]);

  // Filter tasks based on selected category
  const filteredTasks = viewMode === 'active' 
    ? tasks.filter(task => !categoryFilter || task.category === categoryFilter)
    : completedTasks.filter(task => !categoryFilter || task.category === categoryFilter);

  if (!user) return null;

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <PageLayout
      title="Daily Missions"
      subtitle="Complete tasks to gain XP and level up your skills"
    >
      {/* Stats summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <GlassCard className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-blue-500/20">
            <Target className="h-6 w-6 text-blue-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{tasks.length}</p>
            <p className="text-sm text-muted-foreground">Active</p>
          </div>
        </GlassCard>
        <GlassCard className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-green-500/20">
            <Trophy className="h-6 w-6 text-green-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{completedTasks.length}</p>
            <p className="text-sm text-muted-foreground">Completed</p>
          </div>
        </GlassCard>
        <GlassCard className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-purple-500/20">
            <Zap className="h-6 w-6 text-purple-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">{user.currentXp}</p>
            <p className="text-sm text-muted-foreground">Total XP</p>
          </div>
        </GlassCard>
        <GlassCard className="p-4 flex items-center gap-4">
          <div className="p-3 rounded-xl bg-orange-500/20">
            <CheckSquare className="h-6 w-6 text-orange-400" />
          </div>
          <div>
            <p className="text-2xl font-bold text-foreground">
              {tasks.length > 0 ? Math.round((completedTasks.length / (tasks.length + completedTasks.length)) * 100) : 0}%
            </p>
            <p className="text-sm text-muted-foreground">Progress</p>
          </div>
        </GlassCard>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <MissionFilter 
          viewMode={viewMode} 
          onViewModeChange={setViewMode} 
          categoryFilter={categoryFilter}
          onCategoryFilterChange={setCategoryFilter}
        />
        
        <div className="flex gap-3">
          <TaskForm />
          <Button 
            onClick={resetTasks}
            variant="outline"
            className="border-primary/50 text-primary hover:bg-primary/10 hover:border-primary"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Generate Missions
          </Button>
        </div>
      </div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="space-y-4"
      >
        <AnimatePresence mode="popLayout">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task, index) => (
              <motion.div
                key={task.id}
                variants={itemVariants}
                layout
                exit={{ opacity: 0, x: -100 }}
              >
                <MissionCard 
                  task={task} 
                  onComplete={completeTask} 
                />
              </motion.div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <GlassCard variant="gradient" className="p-12 text-center">
                {viewMode === 'active' ? (
                  <>
                    <motion.div
                      animate={{ y: [0, -10, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <CheckSquare className="h-16 w-16 text-primary mx-auto mb-6" />
                    </motion.div>
                    <h3 className="text-2xl font-bold text-foreground mb-3">All Missions Complete!</h3>
                    <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                      Incredible work, Hunter! Generate new missions to continue your journey to the top.
                    </p>
                    <Button 
                      onClick={resetTasks}
                      className="bg-gradient-to-r from-primary to-purple-500 hover:opacity-90 font-bold px-8 py-6 text-lg"
                    >
                      <RefreshCw className="h-5 w-5 mr-2" />
                      Generate New Missions
                    </Button>
                  </>
                ) : (
                  <>
                    <Trophy className="h-16 w-16 text-muted-foreground mx-auto mb-6" />
                    <h3 className="text-2xl font-bold text-foreground mb-3">No Completed Missions Yet</h3>
                    <p className="text-muted-foreground mb-8">
                      Complete your active missions to see them here.
                    </p>
                    <Button 
                      onClick={() => setViewMode('active')}
                      variant="outline"
                      className="font-bold px-6 py-5"
                    >
                      View Active Missions
                    </Button>
                  </>
                )}
              </GlassCard>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </PageLayout>
  );
};

export default DailyMissions;
