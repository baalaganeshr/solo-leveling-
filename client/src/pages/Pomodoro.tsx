import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'wouter';
import PageLayout from '@/components/layout/PageLayout';
import GlassCard from '@/components/common/GlassCard';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/contexts/AppContext';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Coffee, 
  Brain, 
  Trophy,
  Settings,
  Volume2,
  VolumeX
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { toast } from '@/hooks/use-toast';

type TimerMode = 'focus' | 'shortBreak' | 'longBreak';

interface PomodoroSettings {
  focusTime: number; // in minutes
  shortBreakTime: number;
  longBreakTime: number;
  sessionsBeforeLongBreak: number;
  xpPerSession: number;
}

const defaultSettings: PomodoroSettings = {
  focusTime: 25,
  shortBreakTime: 5,
  longBreakTime: 15,
  sessionsBeforeLongBreak: 4,
  xpPerSession: 50,
};

const Pomodoro: React.FC = () => {
  const { user, addTask, completeTask, tasks } = useAppContext();
  const [, setLocation] = useLocation();
  
  // Load settings from localStorage
  const [settings, setSettings] = useState<PomodoroSettings>(() => {
    const saved = localStorage.getItem('soloLeveling_pomodoroSettings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });
  
  const [mode, setMode] = useState<TimerMode>('focus');
  const [timeLeft, setTimeLeft] = useState(settings.focusTime * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessionsCompleted, setSessionsCompleted] = useState(0);
  const [totalFocusTime, setTotalFocusTime] = useState(() => {
    const saved = localStorage.getItem('soloLeveling_totalFocusTime');
    return saved ? parseInt(saved) : 0;
  });
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [settingsOpen, setSettingsOpen] = useState(false);
  
  // Temp settings for dialog
  const [tempSettings, setTempSettings] = useState(settings);

  // Redirect to setup if no user
  useEffect(() => {
    if (!user) {
      setLocation('/setup');
    }
  }, [user, setLocation]);

  // Save settings to localStorage
  useEffect(() => {
    localStorage.setItem('soloLeveling_pomodoroSettings', JSON.stringify(settings));
  }, [settings]);

  // Save total focus time
  useEffect(() => {
    localStorage.setItem('soloLeveling_totalFocusTime', totalFocusTime.toString());
  }, [totalFocusTime]);

  // Get time for current mode
  const getTimeForMode = useCallback((m: TimerMode) => {
    switch (m) {
      case 'focus': return settings.focusTime * 60;
      case 'shortBreak': return settings.shortBreakTime * 60;
      case 'longBreak': return settings.longBreakTime * 60;
    }
  }, [settings]);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      // Timer completed
      setIsRunning(false);
      
      if (mode === 'focus') {
        // Focus session completed
        const newSessionsCompleted = sessionsCompleted + 1;
        setSessionsCompleted(newSessionsCompleted);
        setTotalFocusTime(prev => prev + settings.focusTime);
        
        // Add XP by creating and completing a task
        const pomodoroTask = {
          title: `Pomodoro Focus Session #${newSessionsCompleted}`,
          description: `Completed a ${settings.focusTime} minute focus session`,
          category: 'Focus',
          xpReward: settings.xpPerSession,
          estimatedTime: `${settings.focusTime} mins`,
        };
        
        // Find if there's an existing uncompleted pomodoro task or create new
        addTask(pomodoroTask);
        
        // Auto-complete the task after a brief delay
        setTimeout(() => {
          const latestTask = tasks.find(t => t.title.includes('Pomodoro Focus Session') && !t.isCompleted);
          if (latestTask) {
            completeTask(latestTask.id);
          }
        }, 100);
        
        toast({
          title: "🎉 Focus Session Complete!",
          description: `+${settings.xpPerSession} XP earned! Time for a break.`,
        });
        
        // Determine next break type
        if (newSessionsCompleted % settings.sessionsBeforeLongBreak === 0) {
          setMode('longBreak');
          setTimeLeft(settings.longBreakTime * 60);
        } else {
          setMode('shortBreak');
          setTimeLeft(settings.shortBreakTime * 60);
        }
        
        // Play sound
        if (soundEnabled) {
          playNotificationSound();
        }
      } else {
        // Break completed
        toast({
          title: "Break Over!",
          description: "Ready for another focus session?",
        });
        
        setMode('focus');
        setTimeLeft(settings.focusTime * 60);
        
        if (soundEnabled) {
          playNotificationSound();
        }
      }
    }
    
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft, mode, sessionsCompleted, settings, soundEnabled, addTask, completeTask, tasks]);

  const playNotificationSound = () => {
    // Create a simple beep sound using Web Audio API
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 800;
      oscillator.type = 'sine';
      gainNode.gain.value = 0.3;
      
      oscillator.start();
      setTimeout(() => {
        oscillator.stop();
        audioContext.close();
      }, 200);
    } catch (e) {
      console.log('Audio not supported');
    }
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(getTimeForMode(mode));
  };

  const switchMode = (newMode: TimerMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(getTimeForMode(newMode));
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const getProgress = () => {
    const total = getTimeForMode(mode);
    return ((total - timeLeft) / total) * 100;
  };

  const getModeColor = () => {
    switch (mode) {
      case 'focus': return 'from-red-600 to-orange-500';
      case 'shortBreak': return 'from-green-500 to-emerald-400';
      case 'longBreak': return 'from-blue-500 to-cyan-400';
    }
  };

  const getModeIcon = () => {
    switch (mode) {
      case 'focus': return <Brain className="h-6 w-6" />;
      case 'shortBreak': return <Coffee className="h-6 w-6" />;
      case 'longBreak': return <Coffee className="h-6 w-6" />;
    }
  };

  const saveSettings = () => {
    setSettings(tempSettings);
    setTimeLeft(tempSettings.focusTime * 60);
    setMode('focus');
    setIsRunning(false);
    setSettingsOpen(false);
    toast({
      title: "Settings Saved",
      description: "Your Pomodoro settings have been updated.",
    });
  };

  if (!user) return null;

  return (
    <PageLayout
      title="Pomodoro Timer"
      subtitle="Focus sessions to level up your productivity"
    >
      <div className="max-w-3xl mx-auto space-y-8">
        {/* Mode Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <GlassCard variant="gradient" className="p-6">
            <div className="flex justify-center gap-3">
              <Button
                variant={mode === 'focus' ? 'default' : 'outline'}
                onClick={() => switchMode('focus')}
                className={`px-6 py-5 font-bold ${mode === 'focus' ? 'bg-gradient-to-r from-red-600 to-orange-500 hover:opacity-90 shadow-lg' : 'border-red-500/30 hover:bg-red-500/10 hover:border-red-500'}`}
              >
                <Brain className="h-5 w-5 mr-2" />
                Focus
              </Button>
              <Button
                variant={mode === 'shortBreak' ? 'default' : 'outline'}
                onClick={() => switchMode('shortBreak')}
                className={`px-6 py-5 font-bold ${mode === 'shortBreak' ? 'bg-gradient-to-r from-green-500 to-emerald-400 hover:opacity-90 shadow-lg' : 'border-green-500/30 hover:bg-green-500/10 hover:border-green-500'}`}
              >
                <Coffee className="h-5 w-5 mr-2" />
                Short Break
              </Button>
              <Button
                variant={mode === 'longBreak' ? 'default' : 'outline'}
                onClick={() => switchMode('longBreak')}
                className={`px-6 py-5 font-bold ${mode === 'longBreak' ? 'bg-gradient-to-r from-blue-500 to-cyan-400 hover:opacity-90 shadow-lg' : 'border-blue-500/30 hover:bg-blue-500/10 hover:border-blue-500'}`}
              >
                <Coffee className="h-5 w-5 mr-2" />
                Long Break
              </Button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Timer Display */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <GlassCard variant="glow" className="p-10 relative overflow-hidden">
            {/* Background glow */}
            <div className={`absolute -top-20 -right-20 w-60 h-60 rounded-full blur-3xl opacity-30 ${mode === 'focus' ? 'bg-red-500' : mode === 'shortBreak' ? 'bg-green-500' : 'bg-blue-500'}`} />
            <div className={`absolute -bottom-20 -left-20 w-40 h-40 rounded-full blur-3xl opacity-20 ${mode === 'focus' ? 'bg-orange-500' : mode === 'shortBreak' ? 'bg-emerald-500' : 'bg-cyan-500'}`} />
            
            <div className="relative flex flex-col items-center">
              {/* Circular Progress */}
              <div className="relative w-72 h-72 mb-8">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="144"
                    cy="144"
                    r="136"
                    stroke="currentColor"
                    strokeWidth="10"
                    fill="none"
                    className="text-muted-foreground/10"
                  />
                  <motion.circle
                    cx="144"
                    cy="144"
                    r="136"
                    stroke="url(#gradient)"
                    strokeWidth="10"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 136}
                    strokeDashoffset={2 * Math.PI * 136 * (1 - getProgress() / 100)}
                    initial={false}
                    animate={{ strokeDashoffset: 2 * Math.PI * 136 * (1 - getProgress() / 100) }}
                    transition={{ duration: 0.5 }}
                    className="drop-shadow-lg"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor={mode === 'focus' ? '#dc2626' : mode === 'shortBreak' ? '#22c55e' : '#3b82f6'} />
                      <stop offset="100%" stopColor={mode === 'focus' ? '#f97316' : mode === 'shortBreak' ? '#34d399' : '#22d3ee'} />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.div 
                    className={`p-4 rounded-2xl bg-gradient-to-br ${getModeColor()} text-white mb-4 shadow-xl`}
                    animate={isRunning ? { scale: [1, 1.1, 1] } : {}}
                    transition={{ duration: 1, repeat: isRunning ? Infinity : 0 }}
                  >
                    {getModeIcon()}
                  </motion.div>
                  <motion.span 
                    className="text-6xl font-bold text-foreground font-mono"
                    key={timeLeft}
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.2 }}
                  >
                    {formatTime(timeLeft)}
                  </motion.span>
                  <span className="text-muted-foreground capitalize mt-2 text-lg font-medium">
                    {mode === 'focus' ? 'Focus Time' : mode === 'shortBreak' ? 'Short Break' : 'Long Break'}
                  </span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center gap-6">
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={resetTimer}
                    className="h-16 w-16 rounded-2xl border-cyan-500/30 hover:border-cyan-400 hover:bg-cyan-500/10"
                  >
                    <RotateCcw className="h-7 w-7" />
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    onClick={toggleTimer}
                    className={`h-20 w-20 rounded-2xl bg-gradient-to-br ${getModeColor()} hover:opacity-90 shadow-xl`}
                  >
                    <AnimatePresence mode="wait">
                      {isRunning ? (
                        <motion.div
                          key="pause"
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 180 }}
                        >
                          <Pause className="h-10 w-10" />
                        </motion.div>
                      ) : (
                        <motion.div
                          key="play"
                          initial={{ scale: 0, rotate: -180 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 180 }}
                        >
                          <Play className="h-10 w-10 ml-1" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Button>
                </motion.div>
                
                <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    className={`h-16 w-16 rounded-2xl ${soundEnabled ? 'border-cyan-500/50 bg-cyan-500/10' : 'border-cyan-500/20'}`}
                  >
                    {soundEnabled ? <Volume2 className="h-7 w-7 text-cyan-400" /> : <VolumeX className="h-7 w-7" />}
                  </Button>
                </motion.div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-3 gap-5"
        >
          <GlassCard className="p-6 text-center bg-gradient-to-br from-cyan-500/15 to-cyan-600/5 border-cyan-500/30">
            <Trophy className="h-8 w-8 mx-auto mb-3 text-cyan-400" style={{ filter: 'drop-shadow(0 0 10px rgba(0, 180, 255, 0.5))' }} />
            <div className="text-3xl font-bold text-foreground">{sessionsCompleted}</div>
            <div className="text-sm text-muted-foreground mt-1">Sessions Today</div>
          </GlassCard>
          
          <GlassCard className="p-6 text-center bg-gradient-to-br from-blue-500/15 to-blue-600/5 border-blue-500/30">
            <Brain className="h-8 w-8 mx-auto mb-3 text-blue-400" style={{ filter: 'drop-shadow(0 0 10px rgba(0, 150, 255, 0.5))' }} />
            <div className="text-3xl font-bold text-foreground">{Math.floor(totalFocusTime / 60)}h {totalFocusTime % 60}m</div>
            <div className="text-sm text-muted-foreground mt-1">Total Focus Time</div>
          </GlassCard>
          
          <GlassCard className="p-6 text-center bg-gradient-to-br from-sky-500/15 to-sky-600/5 border-sky-500/30">
            <div className="h-8 w-8 mx-auto mb-3 rounded-lg bg-sky-500/20 flex items-center justify-center text-sky-400 font-bold glow-primary">XP</div>
            <div className="text-3xl font-bold text-foreground">{sessionsCompleted * settings.xpPerSession}</div>
            <div className="text-sm text-muted-foreground mt-1">XP Earned Today</div>
          </GlassCard>
        </motion.div>

        {/* Settings */}
        <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" className="w-full">
              <Settings className="h-4 w-4 mr-2" />
              Timer Settings
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-background border-border">
            <DialogHeader>
              <DialogTitle>Pomodoro Settings</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="focus">Focus Time (min)</Label>
                  <Input
                    id="focus"
                    type="number"
                    min={1}
                    max={120}
                    value={tempSettings.focusTime}
                    onChange={(e) => setTempSettings({...tempSettings, focusTime: parseInt(e.target.value) || 25})}
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="shortBreak">Short Break (min)</Label>
                  <Input
                    id="shortBreak"
                    type="number"
                    min={1}
                    max={30}
                    value={tempSettings.shortBreakTime}
                    onChange={(e) => setTempSettings({...tempSettings, shortBreakTime: parseInt(e.target.value) || 5})}
                    className="bg-background"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="longBreak">Long Break (min)</Label>
                  <Input
                    id="longBreak"
                    type="number"
                    min={1}
                    max={60}
                    value={tempSettings.longBreakTime}
                    onChange={(e) => setTempSettings({...tempSettings, longBreakTime: parseInt(e.target.value) || 15})}
                    className="bg-background"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sessions">Sessions Before Long Break</Label>
                  <Input
                    id="sessions"
                    type="number"
                    min={1}
                    max={10}
                    value={tempSettings.sessionsBeforeLongBreak}
                    onChange={(e) => setTempSettings({...tempSettings, sessionsBeforeLongBreak: parseInt(e.target.value) || 4})}
                    className="bg-background"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="xp">XP Per Session</Label>
                <Input
                  id="xp"
                  type="number"
                  min={10}
                  max={200}
                  value={tempSettings.xpPerSession}
                  onChange={(e) => setTempSettings({...tempSettings, xpPerSession: parseInt(e.target.value) || 50})}
                  className="bg-background"
                />
              </div>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="outline" onClick={() => setSettingsOpen(false)}>
                Cancel
              </Button>
              <Button onClick={saveSettings} className="bg-primary">
                Save Settings
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </PageLayout>
  );
};

export default Pomodoro;
