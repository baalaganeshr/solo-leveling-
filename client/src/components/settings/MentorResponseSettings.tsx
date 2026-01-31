import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from '@/components/common/GlassCard';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { MessageCircle, Save, Users } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { ResponseMode, PersonalityType } from '@/types';
import { getAllPersonalityTypes } from '@/lib/mentorMessages';

const MentorResponseSettings: React.FC = () => {
  const { user, updateResponseMode, updateMentorPersonality } = useAppContext();
  const [selectedMode, setSelectedMode] = useState<ResponseMode>(
    user?.responseMode || 'mixed'
  );
  const [selectedPersonality, setSelectedPersonality] = useState<PersonalityType>(
    user?.mentorPersonality || 'friendly'
  );
  
  const responseModes = [
    {
      id: 'strict' as ResponseMode,
      name: 'Strict',
      description: 'Focus on discipline and high standards',
      example: 'Task failed. This level of performance is unacceptable. Reassess your commitment.'
    },
    {
      id: 'friendly' as ResponseMode, 
      name: 'Friendly',
      description: 'Encouraging and supportive feedback',
      example: 'Don\'t worry about missing this task! Everyone struggles sometimes - you\'ll get it next time!'
    },
    {
      id: 'mixed' as ResponseMode,
      name: 'Mixed',
      description: 'Balanced feedback style (recommended)',
      example: 'You missed the mark on this task. Learn from it and do better next time.'
    },
    {
      id: 'silent' as ResponseMode,
      name: 'Silent Observer',
      description: 'Minimal feedback, just track progress',
      example: '...'
    },
  ];

  const mentorPersonalities = getAllPersonalityTypes();
  
  const handleSaveMode = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;
    
    if (selectedMode === user.responseMode) {
      toast({
        title: "No changes made",
        description: "You're already using this response mode.",
      });
      return;
    }
    
    updateResponseMode(selectedMode);
    
    toast({
      title: "Response mode updated",
      description: "Your mentor response style has been updated.",
    });
  };

  const handleSavePersonality = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;
    
    if (selectedPersonality === user.mentorPersonality) {
      toast({
        title: "No changes made",
        description: "You're already using this mentor personality.",
      });
      return;
    }
    
    updateMentorPersonality(selectedPersonality);
    
    toast({
      title: "Mentor personality updated",
      description: "Your mentor has been changed successfully.",
    });
  };
  
  if (!user) return null;
  
  return (
    <div className="space-y-6">
      {/* Mentor Personality Selection */}
      <GlassCard className="p-6">
        <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center">
          <Users className="h-5 w-5 mr-2 text-primary" />
          Your Mentor
        </h2>
        
        <p className="text-muted-foreground mb-6">
          Choose your mentor's personality type. Your mentor will motivate you
          with quotes and messages based on their personality.
        </p>
        
        <form onSubmit={handleSavePersonality}>
          <div className="space-y-6">
            <div>
              <Label className="text-foreground mb-3 block">
                Select mentor personality
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[400px] overflow-y-auto pr-2">
                {mentorPersonalities.map((mentor) => (
                  <div
                    key={mentor.type}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      selectedPersonality === mentor.type
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/30'
                    }`}
                    onClick={() => setSelectedPersonality(mentor.type)}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="mentorPersonality"
                        checked={selectedPersonality === mentor.type}
                        onChange={() => {}}
                        className="h-4 w-4 text-primary rounded-full"
                      />
                      <span className="ml-2 text-lg">{mentor.icon}</span>
                      <span className="ml-2 font-medium text-foreground">{mentor.name}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{mentor.description}</p>
                    <p className="mt-2 text-xs text-primary/70 italic">Best for: {mentor.bestFor}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="pt-4 border-t border-border">
              <Button 
                type="submit"
                className="bg-primary hover:bg-primary/90"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Mentor
              </Button>
            </div>
          </div>
        </form>
      </GlassCard>

      {/* Response Mode Selection */}
      <GlassCard className="p-6">
        <h2 className="text-xl font-semibold text-foreground mb-6 flex items-center">
          <MessageCircle className="h-5 w-5 mr-2 text-primary" />
          Response Mode
        </h2>
        
        <p className="text-muted-foreground mb-6">
          Choose how your mentor should respond to your completed and missed tasks.
          This affects the overall tone of feedback you receive.
        </p>
        
        <form onSubmit={handleSaveMode}>
          <div className="space-y-6">
            <div>
              <Label className="text-foreground mb-3 block">
                Select response mode
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {responseModes.map((mode) => (
                  <div
                    key={mode.id}
                    className={`border rounded-lg p-4 cursor-pointer transition-colors ${
                      selectedMode === mode.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/30'
                    }`}
                    onClick={() => setSelectedMode(mode.id)}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="responseMode"
                        checked={selectedMode === mode.id}
                        onChange={() => {}}
                        className="h-4 w-4 text-primary rounded-full"
                      />
                      <span className="ml-2 font-medium text-foreground">{mode.name}</span>
                    </div>
                    <p className="mt-1 text-sm text-muted-foreground">{mode.description}</p>
                    <p className="mt-2 text-xs text-foreground/70 italic border-l-2 border-primary/30 pl-2 py-1">
                      "{mode.example}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="pt-4 border-t border-border">
              <Button 
                type="submit"
                className="bg-primary hover:bg-primary/90"
              >
                <Save className="h-4 w-4 mr-2" />
                Save Response Mode
              </Button>
            </div>
          </div>
        </form>
      </GlassCard>
    </div>
  );
};

export default MentorResponseSettings;
