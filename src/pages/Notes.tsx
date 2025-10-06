import React, { useState } from 'react';
import { GeneralNote, Achievement } from '@/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';

interface NotesTabProps {
  generalNotes: GeneralNote[];
  setGeneralNotes: React.Dispatch<React.SetStateAction<GeneralNote[]>>;
  achievements: Achievement[];
}

const NotesTab: React.FC<NotesTabProps> = ({ generalNotes, setGeneralNotes, achievements }) => {
  const [currentNote, setCurrentNote] = useState('');
  const [saveStatus, setSaveStatus] = useState('');

  const handleSave = () => {
    if (currentNote.trim() === '') return;

    const newNote: GeneralNote = {
      id: new Date().toISOString(),
      content: currentNote,
      createdAt: new Date().toISOString(),
    };

    setGeneralNotes(prev => [newNote, ...prev]);
    setCurrentNote('');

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
        <div className="bg-card p-6 rounded-lg border flex flex-col max-h-[600px]">
          <h3 className="text-xl font-bold mb-4">✨ Reflexões Gerais</h3>
          <Textarea
            id="generalNotes"
            className="w-full min-h-[150px] text-base resize-y mb-4"
            placeholder="Escreva sua reflexão aqui..."
            value={currentNote}
            onChange={(e) => setCurrentNote(e.target.value)}
          />
          <Button
            onClick={handleSave}
            className={cn(
              "w-full",
              saveStatus ? "bg-green-500" : "bg-primary"
            )}
          >
            {saveStatus || '💾 Salvar Anotação'}
          </Button>

          <div className="mt-6 flex-1 overflow-y-auto space-y-4 pr-2">
            <h4 className="text-lg font-semibold border-b pb-2">Anotações Salvas</h4>
            {generalNotes.length > 0 ? (
              generalNotes.map(note => (
                <div key={note.id} className="bg-secondary p-4 rounded-md border animate-in fade-in-50">
                  <p className="text-sm whitespace-pre-wrap break-words">{note.content}</p>
                  <p className="text-xs text-muted-foreground mt-2 text-right">
                    {new Date(note.createdAt).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground italic text-center pt-8">Nenhuma anotação geral salva ainda.</p>
            )}
          </div>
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