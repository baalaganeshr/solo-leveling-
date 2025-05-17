import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from '@/components/common/GlassCard';
import { Mentor } from '@/types';
import { Edit, Trash2, ToggleLeft, ToggleRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface MentorListProps {
  onEdit: (mentor: Mentor) => void;
}

const MentorList: React.FC<MentorListProps> = ({ onEdit }) => {
  const { mentors, updateMentor, deleteMentor } = useAppContext();
  
  // Function to get function display name
  const getFunctionDisplayName = (func: string) => {
    switch (func) {
      case 'health': return 'Health Guide';
      case 'productivity': return 'Productivity Coach';
      case 'ai_tech': return 'AI/Tech Advisor';
      case 'mindset': return 'Mindset Coach';
      default: return func;
    }
  };
  
  // Function to get color based on personality type
  const getPersonalityColor = (type: string) => {
    switch (type) {
      case 'strict': return 'bg-red-500';
      case 'friendly': return 'bg-green-500';
      case 'brother': return 'bg-blue-500';
      case 'father': return 'bg-yellow-500';
      case 'commander': return 'bg-purple-500';
      case 'captain': return 'bg-cyan-500';
      case 'assistant': return 'bg-gray-500';
      default: return 'bg-primary';
    }
  };
  
  // Toggle mentor active status
  const toggleMentorStatus = (mentor: Mentor) => {
    updateMentor({
      ...mentor,
      isActive: !mentor.isActive,
    });
  };
  
  // Handle delete with confirmation
  const handleDelete = (mentor: Mentor) => {
    if (window.confirm(`Are you sure you want to delete ${mentor.name}?`)) {
      deleteMentor(mentor.id);
    }
  };
  
  // Get mentor initials
  const getMentorInitials = (name: string) => {
    return name
      .split(' ')
      .map(part => part[0])
      .join('')
      .toUpperCase();
  };
  
  if (mentors.length === 0) {
    return (
      <GlassCard className="p-6 text-center">
        <h3 className="text-lg font-medium text-foreground mb-2">No Mentors Created</h3>
        <p className="text-muted-foreground mb-4">
          Create your first mentor to get personalized tasks and guidance.
        </p>
      </GlassCard>
    );
  }
  
  return (
    <div className="space-y-4">
      {mentors.map((mentor, index) => (
        <motion.div
          key={mentor.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.1 }}
        >
          <GlassCard className="p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <div className={`h-12 w-12 rounded-full ${getPersonalityColor(mentor.personalityType)} flex items-center justify-center text-white text-lg font-bold mr-4`}>
                  {getMentorInitials(mentor.name)}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground flex items-center">
                    {mentor.name}
                    {!mentor.isActive && (
                      <span className="ml-2 text-xs bg-foreground/10 text-muted-foreground px-2 py-0.5 rounded-full">
                        Inactive
                      </span>
                    )}
                  </h3>
                  <div className="text-sm text-muted-foreground mt-0.5">
                    <span className="capitalize">{mentor.personalityType}</span> • {getFunctionDisplayName(mentor.function)}
                  </div>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <button 
                  className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-foreground/5 rounded-md"
                  onClick={() => toggleMentorStatus(mentor)}
                  title={mentor.isActive ? "Deactivate Mentor" : "Activate Mentor"}
                >
                  {mentor.isActive ? 
                    <ToggleRight className="h-5 w-5 text-primary" /> : 
                    <ToggleLeft className="h-5 w-5" />
                  }
                </button>
                <button 
                  className="p-1.5 text-muted-foreground hover:text-foreground hover:bg-foreground/5 rounded-md"
                  onClick={() => onEdit(mentor)}
                  title="Edit Mentor"
                >
                  <Edit className="h-5 w-5" />
                </button>
                <button 
                  className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/5 rounded-md"
                  onClick={() => handleDelete(mentor)}
                  title="Delete Mentor"
                >
                  <Trash2 className="h-5 w-5" />
                </button>
              </div>
            </div>
          </GlassCard>
        </motion.div>
      ))}
    </div>
  );
};

export default MentorList;
