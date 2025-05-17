import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import GlassCard from '@/components/common/GlassCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { UserIcon, Save, Sun, Moon } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const UserProfileSettings: React.FC = () => {
  const { user, updateUserName, theme, toggleTheme } = useAppContext();
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) return;
    
    if (displayName.trim() === '') {
      toast({
        variant: "destructive",
        title: "Name required",
        description: "Please enter a display name.",
      });
      return;
    }
    
    updateUserName(displayName);
    
    toast({
      title: "Profile updated",
      description: "Your profile has been updated successfully.",
    });
  };
  
  if (!user) return null;
  
  return (
    <GlassCard className="p-6">
      <h2 className="text-xl font-semibold text-foreground mb-6">Profile Settings</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="space-y-6">
          <div>
            <Label htmlFor="displayName" className="text-foreground">
              Display Name
            </Label>
            <div className="mt-1.5 relative">
              <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="displayName"
                placeholder="Your display name"
                value={displayName}
                onChange={(e) => setDisplayName(e.target.value)}
                className="pl-10"
              />
            </div>
            <p className="text-xs text-muted-foreground mt-1.5">
              This is how mentors will address you
            </p>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-foreground">Dark Mode</Label>
              <p className="text-xs text-muted-foreground">
                Toggle between light and dark theme
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <Sun className="h-4 w-4 text-muted-foreground" />
              <Switch 
                checked={theme === 'dark'}
                onCheckedChange={toggleTheme}
              />
              <Moon className="h-4 w-4 text-muted-foreground" />
            </div>
          </div>
          
          <div className="pt-4 border-t border-border">
            <Button 
              type="submit"
              className="bg-primary hover:bg-primary/90"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </Button>
          </div>
        </div>
      </form>
    </GlassCard>
  );
};

export default UserProfileSettings;
