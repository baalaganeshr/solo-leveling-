import React, { useState } from 'react';
import { useAppContext } from '@/contexts/AppContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, Zap, Target, Clock } from 'lucide-react';
import { motion } from 'framer-motion';

const categories = [
  'Exercise',
  'Nutrition',
  'Wellness',
  'Meditation',
  'Sleep',
  'Planning',
  'Focus',
  'Organization',
  'Time Management',
  'Efficiency',
  'Learning',
  'Coding',
  'Analysis',
  'Research',
  'Innovation',
  'Mindfulness',
  'Growth',
  'Resilience',
  'Positivity',
  'Discipline',
  'Custom',
];

const xpOptions = [
  { label: 'Easy', value: 50, color: 'text-green-400' },
  { label: 'Medium', value: 100, color: 'text-blue-400' },
  { label: 'Hard', value: 150, color: 'text-purple-400' },
  { label: 'Epic', value: 200, color: 'text-orange-400' },
  { label: 'Legendary', value: 300, color: 'text-red-400' },
];

const TaskForm: React.FC = () => {
  const { addTask } = useAppContext();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Custom');
  const [xpReward, setXpReward] = useState(100);
  const [estimatedTime, setEstimatedTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) return;

    addTask({
      title: title.trim(),
      description: description.trim(),
      category,
      xpReward,
      estimatedTime: estimatedTime || undefined,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setCategory('Custom');
    setXpReward(100);
    setEstimatedTime('');
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-green-600 to-emerald-500 text-white font-bold px-6 py-5 btn-shine shadow-lg hover:shadow-green-500/25">
          <Plus className="h-5 w-5 mr-2" />
          Create Mission
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[520px] bg-background/95 backdrop-blur-xl border-border/50">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold gradient-text flex items-center gap-2">
            <Target className="h-6 w-6 text-primary" />
            Create New Mission
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-5 mt-4">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-medium text-foreground">Mission Title *</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Complete 50 pushups"
              required
              className="bg-background/50 border-border/50 focus:border-primary h-12 text-lg"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-medium text-foreground">Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your mission in detail..."
              className="bg-background/50 border-border/50 resize-none focus:border-primary"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-sm font-medium text-foreground">Category</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger className="bg-background/50 border-border/50 h-12">
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent className="bg-background border-border">
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="time" className="text-sm font-medium text-foreground flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" />
                Estimated Time
              </Label>
              <Input
                id="time"
                value={estimatedTime}
                onChange={(e) => setEstimatedTime(e.target.value)}
                placeholder="e.g., 30 mins"
                className="bg-background/50 border-border/50 h-12"
              />
            </div>
          </div>

          {/* XP Selection */}
          <div className="space-y-3">
            <Label className="text-sm font-medium text-foreground flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-primary" />
              XP Reward
            </Label>
            <div className="grid grid-cols-5 gap-2">
              {xpOptions.map((opt) => (
                <motion.button
                  key={opt.value}
                  type="button"
                  onClick={() => setXpReward(opt.value)}
                  className={`p-3 rounded-xl border-2 transition-all duration-300 ${
                    xpReward === opt.value 
                      ? 'border-primary bg-primary/20 shadow-lg' 
                      : 'border-border/50 hover:border-primary/50 hover:bg-foreground/5'
                  }`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className={`text-lg font-bold ${opt.color}`}>+{opt.value}</div>
                  <div className="text-xs text-muted-foreground">{opt.label}</div>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-border/50">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="px-6">
              Cancel
            </Button>
            <Button type="submit" className="bg-gradient-to-r from-primary to-purple-500 hover:opacity-90 font-bold px-8">
              <Plus className="h-4 w-4 mr-2" />
              Create Mission
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default TaskForm;
