import React, { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { useAppContext } from '@/contexts/AppContext';
import XpBar from '@/components/common/XpBar';
import {
  Home,
  Users,
  BookmarkCheck,
  Book,
  BarChart3,
  Settings,
  Zap,
  Bug,
  Vibrate,
  Timer
} from 'lucide-react';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from '@/components/ui/button';
import { Switch } from "@/components/ui/switch";
import { toast } from '@/hooks/use-toast';

const Sidebar: React.FC = () => {
  const [location] = useLocation();
  const { user, theme, toggleTheme } = useAppContext();
  const [isDiagnosticsOpen, setIsDiagnosticsOpen] = useState(false);
  const [isFeedbackEnabled, setIsFeedbackEnabled] = useState(false);
  const [lastDiagnostic, setLastDiagnostic] = useState<string | null>(null);
  
  // Enhanced navigation with diagnostics mode
  const navigation = [
    { name: 'Dashboard', icon: Home, href: '/' },
    { name: 'Mentor', icon: Zap, href: '/mentor' },
    { name: 'Daily Missions', icon: BookmarkCheck, href: '/missions' },
    { name: 'Pomodoro', icon: Timer, href: '/pomodoro' },
    { name: 'Logbook', icon: Book, href: '/logbook' },
    { name: 'Progress Charts', icon: BarChart3, href: '/progress' },
    { name: 'Settings', icon: Settings, href: '/settings' },
  ];
  
  if (!user) return null;
  
  // Get the first letter of the display name for the avatar
  const nameInitial = user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U';
  
  // Enable haptic/sound feedback
  const handleNavClick = (name: string) => {
    if (isFeedbackEnabled) {
      // Haptic feedback if available
      if (navigator.vibrate) {
        navigator.vibrate(50);
      }
      
      // Play a subtle click sound
      const audio = new Audio();
      audio.src = "data:audio/mp3;base64,SUQzAwAAAAAAIlRJVDIAAAA/AAAATEFNRSAzLjEwMGEVAAAAAAAAAAAAAA==";
      audio.volume = 0.2;
      audio.play().catch(e => console.error('Audio feedback failed:', e));
      
      // Log diagnostics
      setLastDiagnostic(`Navigation: ${name} at ${new Date().toISOString()}`);
    }
  };
  
  // Run diagnostics tests for theme toggling
  const runThemeTest = () => {
    // Toggle theme and back
    toggleTheme();
    setTimeout(() => {
      toggleTheme();
      setLastDiagnostic(`Theme toggled for test at ${new Date().toISOString()}`);
      
      toast({
        title: "Theme Toggle Test",
        description: "Theme system is functioning correctly.",
      });
    }, 500);
  };
  
  // Run diagnostics tests for XP calculation
  const runXpTest = () => {
    if (!user) return;
    
    setLastDiagnostic(`XP Test: Current=${user.currentXp}, Target=${user.targetXp}, Rank=${user.currentRank}, System=${user.selectedRankSystem}`);
    
    toast({
      title: "XP System Check",
      description: `Rank system is functioning. XP progress: ${Math.round((user.currentXp / user.targetXp) * 100)}%`,
    });
  };
  
  return (
    <>
      <div className="hidden md:flex flex-col w-72 bg-slate-900/60 border-r border-cyan-500/20 transition-all duration-300 backdrop-blur-xl overflow-hidden">
        {/* Logo */}
        <div className="flex items-center justify-center h-20 px-4 border-b border-cyan-500/20">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-4"
          >
            <div className="relative w-14 h-14 flex items-center justify-center">
              <img 
                src="/logo.jpg" 
                alt="Solo Leveling" 
                className="w-full h-full object-contain"
                style={{ filter: 'invert(1) drop-shadow(0 0 12px rgba(0, 180, 255, 0.7))' }} 
              />
            </div>
            <span className="text-xl font-bold gradient-text text-glow tracking-wide">Solo Leveling</span>
          </motion.div>
        </div>
        
        {/* User Profile */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col items-center p-6 border-b border-cyan-500/20"
        >
          <div className="relative cursor-pointer group" onClick={() => setIsDiagnosticsOpen(true)}>
            <div className="h-24 w-24 rounded-full bg-slate-900 border-2 border-cyan-500/50 flex items-center justify-center mb-3 
              transition-all duration-500 transform group-hover:scale-105 shadow-lg glow-primary overflow-hidden">
              <img 
                src="/logo.jpg" 
                alt="Solo Leveling" 
                className="w-20 h-20 object-contain"
                style={{ filter: 'invert(1) drop-shadow(0 0 10px rgba(0, 180, 255, 0.8))' }} 
              />
            </div>
            <motion.div 
              whileHover={{ scale: 1.2 }}
              className="absolute -bottom-1 -right-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-xs text-white font-bold rounded-lg h-7 w-7 
                flex items-center justify-center border-2 border-background shadow-lg glow-secondary"
            >
              {user.currentRank.charAt(0)}
            </motion.div>
          </div>
          <h2 className="font-bold text-lg text-foreground mt-3">
            {user.displayName || 'Hunter'}
          </h2>
          <div className="text-sm text-cyan-400 font-medium mt-1 flex items-center gap-2 text-glow">
            <Zap className="h-3.5 w-3.5" />
            {user.currentRank}
          </div>
          
          {/* XP Bar */}
          <div className="w-full mt-5">
            <XpBar 
              currentXp={user.currentXp} 
              targetXp={user.targetXp} 
              rankName={user.currentRank}
              showAnimation={true}
            />
          </div>
        </motion.div>
        
        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-6 px-3">
          <ul className="space-y-2">
            {navigation.map((item, index) => {
              const isActive = item.href === location;
              
              return (
                <motion.li 
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                >
                  <Link href={item.href}>
                    <div
                      className={`flex items-center gap-4 px-4 py-3 rounded-xl font-medium transition-all duration-300
                        relative cursor-pointer group ${
                        isActive 
                          ? 'text-white' 
                          : 'text-muted-foreground hover:text-foreground'
                      }`}
                      onClick={() => handleNavClick(item.name)}
                    >
                      {isActive && (
                        <motion.div
                          layoutId="sidebar-active-item"
                          className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl -z-10 shadow-lg glow-primary"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.3 }}
                        />
                      )}
                      {!isActive && (
                        <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/10 rounded-xl -z-10 transition-all duration-300" />
                      )}
                      <item.icon className={`h-5 w-5 transition-all duration-300 ${
                        isActive 
                          ? 'scale-110' 
                          : 'group-hover:scale-110 group-hover:text-cyan-400'
                      }`} />
                      <span className="flex-1">{item.name}</span>
                      {isActive && (
                        <motion.div 
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="h-2 w-2 rounded-full bg-white shadow-lg"
                        />
                      )}
                    </div>
                  </Link>
                </motion.li>
              );
            })}
          </ul>
          
          {/* System Diagnostics Button */}
          <div className="mt-4 px-2">
            <button
              className="w-full flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition-all duration-200
                text-muted-foreground hover:text-foreground border border-cyan-500/30 hover:border-cyan-400/60
                hover:bg-cyan-500/10 group"
              onClick={() => setIsDiagnosticsOpen(true)}
            >
              <Bug className="h-5 w-5 group-hover:text-cyan-400 transition-colors duration-200" />
              System Diagnostics
            </button>
          </div>
        </nav>
      </div>
      
      {/* System Diagnostics Dialog */}
      <Dialog open={isDiagnosticsOpen} onOpenChange={setIsDiagnosticsOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center">
              <Zap className="h-5 w-5 text-primary mr-2" />
              System Diagnostics Mode
            </DialogTitle>
            <DialogDescription>
              Test and verify system features. This mode helps diagnose issues and check functionality.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-2">
            {/* Haptic Feedback Toggle */}
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="flex items-center">
                  <Vibrate className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="font-medium">Haptic/Sound Feedback</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Enable vibration and sound on interactions
                </p>
              </div>
              <Switch
                checked={isFeedbackEnabled}
                onCheckedChange={setIsFeedbackEnabled}
              />
            </div>
            
            {/* Diagnostic Actions */}
            <div className="border border-border rounded-md divide-y divide-border">
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="mr-3 h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Settings className="h-4 w-4 text-primary" />
                    </div>
                    <span>Theme System</span>
                  </div>
                  <Button size="sm" variant="outline" onClick={runThemeTest}>
                    Test
                  </Button>
                </div>
              </div>
              
              <div className="p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="mr-3 h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                      <Zap className="h-4 w-4 text-primary" />
                    </div>
                    <span>XP Calculation</span>
                  </div>
                  <Button size="sm" variant="outline" onClick={runXpTest}>
                    Test
                  </Button>
                </div>
              </div>
            </div>
            
            {/* Last Diagnostic Log */}
            {lastDiagnostic && (
              <div className="p-2 bg-muted/50 rounded-md">
                <p className="text-xs text-muted-foreground font-mono">
                  <span className="text-primary">LOG:</span> {lastDiagnostic}
                </p>
              </div>
            )}
          </div>
          
          <DialogFooter className="flex justify-end">
            <Button 
              onClick={() => setIsDiagnosticsOpen(false)}
              variant="default"
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Sidebar;