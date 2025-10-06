import React, { useState } from 'react';
import { Notes, Achievement } from '@/types';
import { cn } from '@/lib/utils';

interface NotesTabProps {
  notes: Notes;
  setNotes: React.Dispatch<React.SetStateAction<Notes>>;
  achievements: Achievement[];
}

const NotesTab: React.FC<NotesTabProps> = ({ notes, setNotes, achievements }) => {
  const [saveStatus, setSaveStatus] = useState('');

  const handleSave = () => {
    // The useLocalStorage hook already saves on change, this is for user feedback
    setSaveStatus('✅ Salvo!');
    setTimeout(() => setSaveStatus(''), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-pink-500/10 p-6 rounded-lg border border-pink-500/20">
        <h2 className="text-2xl font-bold">📝 Diário de Aprendizado</h2>
        <p className="text-muted-foreground">Registre suas reflexões, insights e progresso diário</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card p-6 rounded-lg border">
          <h3 className="text-xl font-bold mb-4">✨ Reflexões Gerais</h3>
          <textarea
            id="generalNotes"
            className="w-full min-h-[200px] p-4 border rounded-md text-base bg-background resize-y focus:ring-2 focus:ring-primary focus:outline-none mb-4"
            placeholder="Escreva suas reflexões gerais sobre o aprendizado..."
            value={notes['general'] || ''}
            onChange={(e) => setNotes(prev => ({ ...prev, general: e.target.value }))}
          />
          <button
            onClick={handleSave}
            className={cn(
              "px-4 py-2 rounded-md font-semibold text-white transition-colors w-full",
              saveStatus ? "bg-green-500" : "bg-primary hover:bg-primary/90"
            )}
          >
            {saveStatus || '💾 Salvar Anotações'}
          </button>
        </div>

        <div className="bg-orange-500/10 p-6 rounded-lg border border-orange-500/20">
          <h3 className="text-xl font-bold mb-4">🏆 Conquistas e Microvitórias</h3>
          <div className="space-y-3">
            {achievements.length > 0 ? (
              achievements.slice().reverse().map((achievement, index) => (
                <div key={index} className="flex items-center gap-3 p-3 bg-card rounded-md border-l-4 border-green-500">
                  <span className="text-xl">{achievement.icon}</span>
                  <span className="text-sm font-medium">{achievement.text}</span>
                </div>
              ))
            ) : (
              <p className="text-muted-foreground text-sm">Nenhuma conquista ainda. Complete algumas tarefas para começar!</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotesTab;