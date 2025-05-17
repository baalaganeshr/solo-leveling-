import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from '@/components/common/GlassCard';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { AlertTriangle, BadgeCheck, Save, AlertCircle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { RankSystemType } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const RankSettings: React.FC = () => {
  const { user, updateRankSystem } = useAppContext();
  const [selectedSystem, setSelectedSystem] = useState<RankSystemType>(
    user?.selectedRankSystem || 'type_a'
  );
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  
  const rankSystems = [
    {
      id: 'type_a' as RankSystemType,
      name: 'Hunter Ranks',
      description: 'Progress from E-Rank to S-Rank with 5 levels each',
      example: 'E1 → D1 → C1 → B1 → A1 → S1',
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
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;
    
    if (selectedSystem === user.selectedRankSystem) {
      toast({
        title: "No changes made",
        description: "You're already using this rank system.",
      });
      return;
    }
    
    // Show confirmation dialog before resetting progress
    setShowConfirmDialog(true);
  };
  
  const confirmSystemChange = () => {
    if (!user) return;
    
    updateRankSystem(selectedSystem);
    setShowConfirmDialog(false);
    
    toast({
      title: "Rank system updated",
      description: "Your rank system has been changed and progress reset.",
    });
  };
  
  if (!user) return null;
  
  return (
    <>
      <GlassCard className="p-6">
        <h2 className="text-xl font-semibold text-foreground mb-4">Rank System</h2>
        <div className="mb-6 p-3 border border-yellow-500/30 bg-yellow-500/5 rounded-md flex items-start">
          <AlertTriangle className="text-yellow-500 h-5 w-5 mr-2 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-foreground/90">
            Changing your rank system will reset your current rank and XP progress.
            This action cannot be undone.
          </p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="space-y-6">
            <div>
              <Label className="text-foreground mb-3 block">
                Select your rank progression system
              </Label>
              <div className="space-y-3">
                {rankSystems.map((system) => (
                  <div
                    key={system.id}
                    className={`border rounded-lg p-3 cursor-pointer transition-colors ${
                      selectedSystem === system.id
                        ? 'border-primary bg-primary/10'
                        : 'border-border hover:border-primary/30'
                    }`}
                    onClick={() => setSelectedSystem(system.id)}
                  >
                    <div className="flex items-center">
                      <input
                        type="radio"
                        name="rankSystem"
                        checked={selectedSystem === system.id}
                        onChange={() => {}}
                        className="h-4 w-4 text-primary rounded-full"
                      />
                      <span className="ml-2 font-medium text-foreground">{system.name}</span>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{system.description}</p>
                    <p className="mt-1 text-xs font-mono text-primary/70">{system.example}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="pt-4 border-t border-border">
              <Button 
                type="submit"
                className="bg-primary hover:bg-primary/90"
              >
                <BadgeCheck className="h-4 w-4 mr-2" />
                Save Rank System
              </Button>
            </div>
          </div>
        </form>
      </GlassCard>
      
      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <AlertCircle className="h-5 w-5 text-destructive mr-2" />
              Confirm Rank System Change
            </DialogTitle>
            <DialogDescription>
              Changing your rank system will reset your progress. You are currently
              {' '}{user.currentRank} with {user.currentXp} XP.
              This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          
          <DialogFooter className="flex space-x-2 sm:space-x-0">
            <Button
              variant="outline"
              onClick={() => setShowConfirmDialog(false)}
            >
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={confirmSystemChange}
            >
              Reset and Change
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default RankSettings;
