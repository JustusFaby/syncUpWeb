'use client';

import { useState } from 'react';
import { Search, Bell, Settings, LogOut, LayoutDashboard, Users, Briefcase, MessageSquare, User, Menu } from 'lucide-react';
import DashboardPage from '@/components/pages/dashboard';
import CommunityPage from '@/components/pages/community';
import ProfilePage from '@/components/pages/profile';
import SearchPage from '@/components/pages/search';

export default function SyncUpApp() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'search', label: 'Search', icon: Briefcase },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar Navigation */}
      <aside className="w-20 flex flex-col items-center justify-between py-6 px-3 border-r border-border bg-sidebar">
        <div className="space-y-8 flex flex-col items-center">
          <div className="w-12 h-12 rounded-lg bg-primary text-primary-foreground flex items-center justify-center font-bold text-lg">
            S
          </div>
        
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id)}
                className={`w-12 h-12 rounded-lg flex items-center justify-center transition-all ${
                  currentPage === item.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-sidebar-foreground hover:bg-sidebar-accent'
                }`}
                title={item.label}
              >
                <IconComponent className="w-5 h-5" />
              </button>
            );
          })}

        </div>

        <div className="flex flex-col items-center gap-4">
          <button className="w-12 h-12 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent flex items-center justify-center transition-all">
            <Settings className="w-5 h-5" />
          </button>

          <button className="w-12 h-12 rounded-lg text-sidebar-foreground hover:bg-destructive hover:text-destructive-foreground flex items-center justify-center transition-all">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="border-b border-border bg-card px-8 py-4 flex items-center justify-between">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-lg bg-muted text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>
          </div>

          <div className="flex items-center gap-6">
            <button className="w-10 h-10 rounded-lg hover:bg-muted flex items-center justify-center transition-all">
              <Bell className="w-5 h-5 text-foreground" />
            </button>

            <button className="w-10 h-10 rounded-lg hover:bg-muted flex items-center justify-center transition-all">
              <Settings className="w-5 h-5 text-foreground" />
            </button>

            <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center cursor-pointer hover:opacity-80 transition-all">
              J
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto">
          {currentPage === 'dashboard' && <DashboardPage />}
          {currentPage === 'community' && <CommunityPage />}
          {currentPage === 'profile' && <ProfilePage />}
          {currentPage === 'search' && <SearchPage />}
        </main>
      </div>
    </div>
  );
}
