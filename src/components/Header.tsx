import React from 'react';

interface HeaderProps {
  title: string;
  subtitle: string;
  overallProgress: number;
}

const Header: React.FC<HeaderProps> = ({ title, subtitle, overallProgress }) => {
  return (
    <header className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 py-8 border-b">
      <div className="container text-center">
        <h1 className="text-2xl md:text-3xl font-bold mb-4 text-foreground leading-tight">{title}</h1>
        <p className="text-lg text-muted-foreground mb-6 max-w-3xl mx-auto">
          <strong>Objetivo:</strong> {subtitle}
        </p>
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <div className="flex-1 h-3 bg-secondary rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-cyan-400 rounded-full transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            ></div>
          </div>
          <span className="text-sm font-medium text-muted-foreground w-24 text-right">{overallProgress}% completo</span>
        </div>
      </div>
    </header>
  );
};

export default Header;