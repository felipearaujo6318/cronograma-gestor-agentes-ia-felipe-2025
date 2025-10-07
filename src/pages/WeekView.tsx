import React, { useState } from 'react';
import { Week, CompletedTasks, Notes, LearningResource, TaskNote } from '@/types';
import { cn } from '@/lib/utils';
import { Notebook, Bookmark } from 'lucide-react';
import NoteModal from '@/components/NoteModal';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import LearningResources from '@/components/LearningResources';

interface WeekViewProps {
  weekData: Week;
  completedTasks: CompletedTasks;
  notes: Notes;
  onTaskToggle: (taskId: string, isCompleted: boolean) => void;
  setNotes: React.Dispatch<React.SetStateAction<Notes>>;
  addAchievement: (typeId: string, dynamicPart?: string) => Promise<void>;
  learningResources: LearningResource[];
  onAddResource: (resource: Omit<LearningResource, 'id' | 'user_id'>) => void;
  onEditResource: (resourceId: string, updatedData: Partial<Omit<LearningResource, 'id' | 'user_id'>>) => void;
  onDeleteResource: (resourceId: string) => void;
  onToggleReview: (noteId: string, type: 'task', currentNote: TaskNote | undefined) => void;
  checkNoteAchievements: () => Promise<void>;
  checkDayAchievements: () => Promise<void>;
  addingResourceForWeek: number | null;
  setAddingResourceForWeek: (weekNumber: number | null) => void;
  newResourceData: { url: string; title: string; description: string; };
  setNewResourceData: React.Dispatch<React.SetStateAction<{ url: string; title: string; description: string; }>>;
}

const formatDayName = (dayKey: string) => {
  const dayNames: { [key: string]: string } = {
    'segunda': 'Segunda', 'terca': 'Terça', 'quarta': 'Quarta', 'quinta': 'Quinta',
    'sexta': 'Sexta', 'sabado': 'Sábado', 'domingo': 'Domingo',
    'segunda_a_quinta': 'Segunda a Quinta', 'sexta_a_domingo': 'Sexta a Domingo'
  };
  return dayNames[dayKey] || dayKey;
};

const WeekView: React.FC<WeekViewProps> = ({ 
  weekData, completedTasks, notes, onTaskToggle, setNotes, addAchievement,
  learningResources, onAddResource, onEditResource, onDeleteResource, onToggleReview,
  checkNoteAchievements, checkDayAchievements,
  addingResourceForWeek, setAddingResourceForWeek, newResourceData, setNewResourceData
}) => {
  const { user } = useAuth();
  const [modalState, setModalState] = useState<{ isOpen: boolean; taskId: string | null; taskTitle: string | null; }>({ isOpen: false, taskId: null, taskTitle: null });

  const handleOpenNoteModal = (taskId: string, taskTitle: string) => setModalState({ isOpen: true, taskId, taskTitle });
  const handleCloseNoteModal = () => setModalState({ isOpen: false, taskId: null, taskTitle: null });

  const handleSaveNote = async (newContent: string) => {
    if (modalState.taskId && user) {
      const existingNote = notes[modalState.taskId] || { review_stage: 0, next_review_at: null };
      const updatedNote = { ...existingNote, task_id: modalState.taskId, content: newContent };
      
      setNotes(prev => ({ ...prev, [modalState.taskId!]: updatedNote }));
      await addAchievement('TASK_NOTE_SAVED');
      await checkNoteAchievements();
      
      await supabase.from('task_notes').upsert({ ...updatedNote, user_id: user.id }, { onConflict: 'user_id,task_id' });
    }
  };

  const checkDailyCompletion = async (dayKey: string) => {
    const dayTasks = weekData.dias[dayKey].tarefas;
    if (dayTasks.every((_, index) => completedTasks[`${weekData.numero}-${dayKey}-${index + 1}`])) {
      await addAchievement('DAILY_COMPLETED', formatDayName(dayKey));
      await checkDayAchievements();
    }
  };

  return (
    <>
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="bg-purple-500/10 p-6 rounded-lg border border-purple-500/20">
          <h2 className="text-2xl font-bold mb-2">🔹 SEMANA {weekData.numero} — {weekData.titulo}</h2>
          <p className="text-muted-foreground mb-4"><strong>Meta:</strong> {weekData.meta}</p>
          <div className="bg-card p-4 rounded-md">
            <h4 className="font-semibold mb-2">📘 Conteúdo do PDF:</h4>
            <ul className="space-y-1 list-disc list-inside">{weekData.modulos.map((m, i) => <li key={i} className="text-sm">{m}</li>)}</ul>
          </div>
          {weekData.objetivo_aprendizado && <p className="mt-4 text-sm bg-card p-3 rounded-md"><strong>🧠 Objetivo de aprendizado:</strong> {weekData.objetivo_aprendizado}</p>}
        </div>

        <LearningResources 
          weekData={weekData} 
          resources={learningResources} 
          onAddResource={onAddResource} 
          onEditResource={onEditResource} 
          onDeleteResource={onDeleteResource}
          isAdding={addingResourceForWeek === weekData.numero}
          setIsAdding={(isAdding) => setAddingResourceForWeek(isAdding ? weekData.numero : null)}
          newResourceData={newResourceData}
          setNewResourceData={setNewResourceData}
        />

        <div className="grid grid-cols-1 md-grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(weekData.dias).map(([dayKey, dayData]) => (
            <div key={dayKey} className="bg-card p-6 rounded-lg border">
              <h4 className="font-bold text-primary pb-2 mb-4 border-b-2">{formatDayName(dayKey)} {dayData.horario ? `(${dayData.horario})` : ''}</h4>
              <div className="space-y-3 mb-4">
                {dayData.tarefas.map((tarefa, index) => {
                  const taskId = `${weekData.numero}-${dayKey}-${index + 1}`;
                  const isCompleted = !!completedTasks[taskId];
                  const note = notes[taskId];
                  const hasNote = !!note?.content?.trim();
                  const isInReview = !!note?.next_review_at;

                  return (
                    <div key={index} className="flex items-center gap-1">
                      <label className={cn("flex-1 flex items-start gap-3 p-3 rounded-md cursor-pointer transition-colors border", isCompleted ? "bg-green-500/10 border-green-500/20" : "bg-background hover:bg-secondary")}>
                        <input type="checkbox" className="mt-1 h-4 w-4 accent-primary flex-shrink-0" checked={isCompleted} onChange={async (e) => { onTaskToggle(taskId, e.target.checked); if (e.target.checked) await checkDailyCompletion(dayKey); }} />
                        <span className={cn("text-sm", isCompleted && "line-through text-muted-foreground")}>{tarefa}</span>
                      </label>
                      <Button variant="ghost" size="icon" className="flex-shrink-0 h-10 w-10" onClick={() => handleOpenNoteModal(taskId, tarefa)}>
                        <Notebook className={cn("h-5 w-5", hasNote ? "text-primary" : "text-muted-foreground")} />
                      </Button>
                      <Button variant="ghost" size="icon" className="flex-shrink-0 h-10 w-10" onClick={() => onToggleReview(taskId, 'task', note)} disabled={!hasNote}>
                        <Bookmark className={cn("h-5 w-5", isInReview ? "text-yellow-500 fill-yellow-500" : "text-muted-foreground")} />
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {modalState.isOpen && <NoteModal isOpen={modalState.isOpen} onClose={handleCloseNoteModal} taskTitle={modalState.taskTitle!} noteContent={notes[modalState.taskId!]?.content || ''} onSave={handleSaveNote} />}
    </>
  );
};

export default WeekView;