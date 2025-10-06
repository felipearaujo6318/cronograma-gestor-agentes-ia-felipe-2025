import React, { useState } from 'react';
import { Week, CompletedTasks, Notes, LearningResource } from '@/types';
import { cn } from '@/lib/utils';
import { Notebook } from 'lucide-react';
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
  addAchievement: (icon: string, text: string) => void;
  learningResources: LearningResource[];
  onAddResource: (resource: Omit<LearningResource, 'id' | 'user_id'>) => void;
  onDeleteResource: (resourceId: string) => void;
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
  weekData, 
  completedTasks, 
  notes, 
  onTaskToggle, 
  setNotes, 
  addAchievement,
  learningResources,
  onAddResource,
  onDeleteResource
}) => {
  const { user } = useAuth();
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    taskId: string | null;
    taskTitle: string | null;
  }>({ isOpen: false, taskId: null, taskTitle: null });

  const handleOpenNoteModal = (taskId: string, taskTitle: string) => {
    setModalState({ isOpen: true, taskId, taskTitle });
  };

  const handleCloseNoteModal = () => {
    setModalState({ isOpen: false, taskId: null, taskTitle: null });
  };

  const handleSaveNote = async (newContent: string) => {
    if (modalState.taskId && user) {
      setNotes(prev => ({ ...prev, [modalState.taskId!]: newContent }));
      addAchievement('📝', 'Anotação salva com sucesso!');
      
      await supabase
        .from('task_notes')
        .upsert({ task_id: modalState.taskId, content: newContent, user_id: user.id }, { onConflict: 'user_id,task_id' });
    }
  };

  const checkDailyCompletion = (dayKey: string) => {
    const dayTasks = weekData.dias[dayKey].tarefas;
    const allDayTasksCompleted = dayTasks.every((_, index) => completedTasks[`${weekData.numero}-${dayKey}-${index + 1}`]);
    
    if (allDayTasksCompleted) {
      addAchievement(`🏆 Dia completo!`, `Todas as tarefas de ${formatDayName(dayKey)} da semana ${weekData.numero} concluídas!`);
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
            <ul className="space-y-1 list-disc list-inside">
              {weekData.modulos.map((modulo, index) => (
                <li key={index} className="text-sm">{modulo}</li>
              ))}
            </ul>
          </div>
          {weekData.objetivo_aprendizado && (
              <p className="mt-4 text-sm bg-card p-3 rounded-md"><strong>🧠 Objetivo de aprendizado:</strong> {weekData.objetivo_aprendizado}</p>
          )}
        </div>

        <LearningResources 
          weekData={weekData}
          resources={learningResources}
          onAddResource={onAddResource}
          onDeleteResource={onDeleteResource}
        />

        <div className="grid grid-cols-1 md-grid-cols-2 lg:grid-cols-3 gap-6">
          {Object.entries(weekData.dias).map(([dayKey, dayData]) => (
            <div key={dayKey} className="bg-card p-6 rounded-lg border">
              <h4 className="font-bold text-primary pb-2 mb-4 border-b-2">
                {formatDayName(dayKey)} {dayData.horario ? `(${dayData.horario})` : ''}
              </h4>
              <div className="space-y-3 mb-4">
                {dayData.tarefas.map((tarefa, index) => {
                  const taskId = `${weekData.numero}-${dayKey}-${index + 1}`;
                  const isCompleted = !!completedTasks[taskId];
                  const hasNote = notes[taskId] && notes[taskId].trim() !== '';

                  return (
                    <div key={index} className="flex items-center gap-2">
                      <label
                        className={cn(
                          "flex-1 flex items-start gap-3 p-3 rounded-md cursor-pointer transition-colors border",
                          isCompleted ? "bg-green-500/10 border-green-500/20" : "bg-background hover:bg-secondary"
                        )}
                      >
                        <input
                          type="checkbox"
                          className="mt-1 h-4 w-4 accent-primary flex-shrink-0"
                          checked={isCompleted}
                          onChange={(e) => {
                            onTaskToggle(taskId, e.target.checked);
                            if (e.target.checked) {
                              setTimeout(() => checkDailyCompletion(dayKey), 100);
                            }
                          }}
                        />
                        <span className={cn("text-sm", isCompleted && "line-through text-muted-foreground")}>
                          {tarefa}
                        </span>
                      </label>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="flex-shrink-0 h-10 w-10"
                        onClick={() => handleOpenNoteModal(taskId, tarefa)}
                      >
                        <Notebook className={cn(
                          "h-5 w-5",
                          hasNote ? "text-primary" : "text-muted-foreground"
                        )} />
                      </Button>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {modalState.isOpen && (
        <NoteModal
          isOpen={modalState.isOpen}
          onClose={handleCloseNoteModal}
          taskTitle={modalState.taskTitle!}
          noteContent={notes[modalState.taskId!] || ''}
          onSave={handleSaveNote}
        />
      )}
    </>
  );
};

export default WeekView;