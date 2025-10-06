import React, { useState } from 'react';
import { GeneralNote, DisplayAchievement } from '@/types';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Pencil, Trash2, Save, X, Bookmark } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface NotesTabProps {
  generalNotes: GeneralNote[];
  setGeneralNotes: React.Dispatch<React.SetStateAction<GeneralNote[]>>;
  achievements: DisplayAchievement[];
  onToggleReview: (noteId: string, type: 'general', currentNote: GeneralNote | undefined) => void;
  addAchievement: (typeId: string, dynamicPart?: string) => Promise<void>;
  checkNoteAchievements: () => Promise<void>;
}

const NotesTab: React.FC<NotesTabProps> = ({ generalNotes, setGeneralNotes, achievements, onToggleReview, addAchievement, checkNoteAchievements }) => {
  const { user } = useAuth();
  const [currentNote, setCurrentNote] = useState('');
  const [saveStatus, setSaveStatus] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editingContent, setEditingContent] = useState('');

  const handleSaveNewNote = async () => {
    if (currentNote.trim() === '' || !user) return;

    const { data, error } = await supabase
      .from('general_notes')
      .insert({ content: currentNote, user_id: user.id, review_stage: 0 })
      .select()
      .single();

    if (error) {
      console.error('Error saving note:', error);
      setSaveStatus('❌ Erro!');
    } else {
      const newNote: GeneralNote = {
        id: data.id,
        content: data.content,
        createdAt: data.created_at,
        review_stage: data.review_stage,
        next_review_at: data.next_review_at,
      };
      setGeneralNotes(prev => [newNote, ...prev]);
      setCurrentNote('');
      setSaveStatus('✅ Salvo!');
      await addAchievement('GENERAL_NOTE_SAVED');
      await checkNoteAchievements();
    }

    setTimeout(() => setSaveStatus(''), 2000);
  };

  const handleDeleteNote = async (noteId: string) => {
    if (window.confirm('Tem certeza que deseja excluir esta anotação?')) {
      const { error } = await supabase.from('general_notes').delete().match({ id: noteId });
      if (error) console.error('Error deleting note:', error);
      else setGeneralNotes(prev => prev.filter(note => note.id !== noteId));
      await checkNoteAchievements();
    }
  };

  const handleStartEditing = (note: GeneralNote) => {
    setEditingNoteId(note.id);
    setEditingContent(note.content);
  };

  const handleCancelEditing = () => {
    setEditingNoteId(null);
    setEditingContent('');
  };

  const handleSaveEditing = async () => {
    if (!editingNoteId) return;
    const { error } = await supabase.from('general_notes').update({ content: editingContent }).match({ id: editingNoteId });
    if (error) {
      console.error('Error updating note:', error);
    } else {
      setGeneralNotes(prev => prev.map(note => note.id === editingNoteId ? { ...note, content: editingContent } : note));
      handleCancelEditing();
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-pink-500/10 p-6 rounded-lg border border-pink-500/20">
        <h2 className="text-2xl font-bold">📝 Diário de Aprendizado</h2>
        <p className="text-muted-foreground">Registre suas reflexões, insights e progresso diário. Você pode usar Markdown para formatar.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-card p-6 rounded-lg border flex flex-col max-h-[600px]">
          <h3 className="text-xl font-bold mb-4">✨ Reflexões Gerais</h3>
          <Textarea id="generalNotes" className="w-full min-h-[150px] text-base resize-y mb-4" placeholder="Escreva sua reflexão aqui... Ex: **negrito**, *itálico*, - lista" value={currentNote} onChange={(e) => setCurrentNote(e.target.value)} />
          <Button onClick={handleSaveNewNote} className={cn("w-full", saveStatus.includes('✅') ? "bg-green-500" : saveStatus.includes('❌') ? "bg-destructive" : "bg-primary")}>
            {saveStatus || '💾 Salvar Anotação'}
          </Button>

          <div className="mt-6 flex-1 overflow-y-auto space-y-4 pr-2">
            <h4 className="text-lg font-semibold border-b pb-2">Anotações Salvas</h4>
            {generalNotes.length > 0 ? (
              generalNotes.map(note => (
                <div key={note.id} className="bg-secondary p-4 rounded-md border animate-in fade-in-50 group">
                  {editingNoteId === note.id ? (
                    <div className="space-y-2">
                      <Textarea value={editingContent} onChange={(e) => setEditingContent(e.target.value)} className="min-h-[100px]" />
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={handleCancelEditing}><X className="h-4 w-4" /></Button>
                        <Button variant="ghost" size="icon" onClick={handleSaveEditing}><Save className="h-4 w-4 text-primary" /></Button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="prose prose-sm dark:prose-invert max-w-none">
                        <ReactMarkdown remarkPlugins={[remarkGfm]}>{note.content}</ReactMarkdown>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <p className="text-xs text-muted-foreground">{new Date(note.createdAt).toLocaleString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })}</p>
                        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onToggleReview(note.id, 'general', note)}>
                            <Bookmark className={cn("h-4 w-4", note.next_review_at ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground")} />
                          </Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleStartEditing(note)}><Pencil className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => handleDeleteNote(note.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                        </div>
                      </div>
                    </>
                  )}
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