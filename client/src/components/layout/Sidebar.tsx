import React from 'react';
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
  Shield,
} from 'lucide-react';

const Sidebar: React.FC = () => {
  const [location] = useLocation();
  const { user } = useAppContext();
  
  const navigation = [
    { name: 'Dashboard', icon: Home, href: '/' },
    { name: 'Mentor Creator', icon: Users, href: '/mentors' },
    { name: 'Daily Missions', icon: BookmarkCheck, href: '/missions' },
    { name: 'Logbook', icon: Book, href: '/logbook' },
    { name: 'Progress Charts', icon: BarChart3, href: '/progress' },
    { name: 'Settings', icon: Settings, href: '/settings' },
  ];
  
  if (!user) return null;
  
  // Get the first letter of the display name for the avatar
  const nameInitial = user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U';
  
  return (
    <div className="hidden md:flex flex-col w-64 bg-background border-r border-border">
      {/* Logo */}
      <div className="flex items-center justify-center h-16 px-4 border-b border-border">
        <h1 className="text-xl font-bold text-foreground flex items-center gap-2">
          <Shield className="h-6 w-6 text-primary" />
          Solo Leveling
        </h1>
      </div>
      
      {/* User Profile */}
      <div className="flex flex-col items-center p-4 border-b border-border">
        <div className="relative">
          <div className="h-16 w-16 rounded-full bg-secondary flex items-center justify-center text-white text-xl font-bold mb-2">
            {nameInitial}
          </div>
          <div className="absolute -bottom-1 -right-1 bg-primary text-xs text-white font-medium rounded-full h-6 w-6 flex items-center justify-center border-2 border-background">
            {user.currentRank.charAt(0)}
          </div>
        </div>
        <h2 className="font-semibold text-foreground mt-2">
          {user.displayName || 'Hunter'}
        </h2>
        <div className="text-xs text-muted-foreground mt-1">
          {user.currentRank}
        </div>
        
        {/* XP Bar */}
        <div className="w-full mt-4">
          <XpBar 
            currentXp={user.currentXp} 
            targetXp={user.targetXp} 
            rankName={user.currentRank}
            showAnimation={false}
          />
        </div>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {navigation.map((item) => {
            const isActive = item.href === location;
            
            return (
              <li key={item.name}>
                <Link href={item.href}>
                  <a className={`flex items-center gap-3 px-4 py-2.5 rounded-lg font-medium transition-colors relative ${
                    isActive 
                      ? 'text-foreground' 
                      : 'text-muted-foreground hover:text-foreground hover:bg-foreground/5'
                  }`}>
                    {isActive && (
                      <motion.div
                        layoutId="sidebar-active-item"
                        className="absolute inset-0 bg-primary/20 rounded-lg -z-10"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                    <item.icon className="h-5 w-5" />
                    {item.name}
                  </a>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;
