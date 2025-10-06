import React from 'react';
import { cn } from '@/lib/utils';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'overview', label: 'Visão Geral' },
    { id: 'week-1', label: 'Semana 1' },
    { id: 'week-2', label: 'Semana 2' },
    { id: 'week-3', label: 'Semana 3' },
    { id: 'week-4', label: 'Semana 4' },
    { id: 'week-5', label: 'Semana 5' },
    { id: 'week-6', label: 'Semana 6' },
    { id: 'notes', label: 'Diário' },
    { id: 'review', label: 'Revisão' },
  ];

  return (
    <nav className="bg-card border-b sticky top-0 z-50">
      <div className="container">
        <div className="flex gap-2 overflow-x-auto py-4">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                'px-4 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap flex-shrink-0',
                'border',
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-transparent text-muted-foreground hover:bg-secondary hover:text-foreground'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;