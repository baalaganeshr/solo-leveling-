import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from '@/components/common/GlassCard';
import { Task } from '@/types';
import { Trash2, CheckCircle, Clock, Zap, Target } from 'lucide-react';
import { motion } from 'framer-motion';

interface MissionCardProps {
  task: Task;
  onComplete: (id: string) => void;
}

const MissionCard: React.FC<MissionCardProps> = ({ task, onComplete }) => {
  const { deleteTask } = useAppContext();
  
  // Function to get category color and icon
  const getCategoryStyle = (category?: string) => {
    if (!category) return { bg: 'bg-primary/20', text: 'text-primary', border: 'border-primary/30' };
    
    switch (category.toLowerCase()) {
      case 'exercise':
      case 'nutrition':
      case 'wellness':
      case 'meditation':
      case 'sleep':
        return { bg: 'bg-green-500/20', text: 'text-green-400', border: 'border-green-500/30' };
        
      case 'planning':
      case 'focus':
      case 'organization':
      case 'time management':
      case 'efficiency':
        return { bg: 'bg-blue-500/20', text: 'text-blue-400', border: 'border-blue-500/30' };
        
      case 'learning':
      case 'coding':
      case 'analysis':
      case 'research':
      case 'innovation':
        return { bg: 'bg-purple-500/20', text: 'text-purple-400', border: 'border-purple-500/30' };
        
      case 'mindfulness':
      case 'growth':
      case 'resilience':
      case 'positivity':
      case 'discipline':
        return { bg: 'bg-yellow-500/20', text: 'text-yellow-400', border: 'border-yellow-500/30' };
        
      default:
        return { bg: 'bg-primary/20', text: 'text-primary', border: 'border-primary/30' };
    }
  };
  
  const categoryStyle = getCategoryStyle(task.category);
  
  const handleComplete = () => {
    onComplete(task.id);
  };
  
  return (
    <GlassCard 
      variant={task.isCompleted ? "dark" : "gradient"} 
      className={`p-5 group transition-all duration-300 ${task.isCompleted ? 'opacity-60' : ''}`}
      hover={!task.isCompleted}
    >
      <div className="flex items-start gap-4">
        {/* Custom checkbox */}
        <motion.button 
          onClick={handleComplete}
          className={`flex-shrink-0 h-7 w-7 rounded-lg border-2 flex items-center justify-center transition-all duration-300 ${
            task.isCompleted 
              ? 'bg-green-500 border-green-500' 
              : `${categoryStyle.border} hover:border-primary hover:bg-primary/10`
          }`}
          whileTap={{ scale: 0.9 }}
          whileHover={{ scale: 1.1 }}
        >
          {task.isCompleted && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 500 }}
            >
              <CheckCircle className="h-5 w-5 text-white" />
            </motion.div>
          )}
        </motion.button>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <h3 className={`font-bold text-lg transition-colors duration-300 ${
            task.isCompleted ? 'text-muted-foreground line-through' : 'text-foreground group-hover:text-primary'
          }`}>
            {task.title}
          </h3>
          <p className={`text-sm mt-1.5 leading-relaxed ${
            task.isCompleted ? 'text-muted-foreground/60 line-through' : 'text-muted-foreground'
          }`}>
            {task.description}
          </p>
          
          <div className="flex flex-wrap items-center mt-4 gap-3">
            <span className={`text-xs font-medium ${categoryStyle.bg} ${categoryStyle.text} py-1.5 px-3 rounded-lg flex items-center gap-1.5`}>
              <Target className="h-3 w-3" />
              {task.category || 'Task'}
            </span>
            {task.estimatedTime && (
              <span className="text-xs text-muted-foreground flex items-center gap-1.5 bg-foreground/5 py-1.5 px-3 rounded-lg">
                <Clock className="h-3 w-3" />
                {task.estimatedTime}
              </span>
            )}
            {task.isCompleted && task.completedAt && (
              <span className="text-xs text-green-400 flex items-center gap-1.5 bg-green-500/10 py-1.5 px-3 rounded-lg">
                <CheckCircle className="h-3 w-3" />
                Completed
              </span>
            )}
          </div>
        </div>
        
        {/* XP and actions */}
        <div className="flex flex-col items-end gap-3">
          <motion.span 
            className="text-sm font-bold bg-gradient-to-r from-primary/20 to-purple-500/20 text-primary rounded-xl px-4 py-2 flex items-center gap-1.5 border border-primary/30"
            whileHover={{ scale: 1.05 }}
          >
            <Zap className="h-4 w-4" />
            +{task.xpReward} XP
          </motion.span>
          {!task.isCompleted && (
            <motion.button 
              onClick={() => deleteTask(task.id)}
              className="text-muted-foreground/50 hover:text-red-500 transition-colors p-2 hover:bg-red-500/10 rounded-lg"
              title="Delete task"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Trash2 className="h-4 w-4" />
            </motion.button>
          )}
        </div>
      </div>
    </GlassCard>
  );
};

export default MissionCard;
