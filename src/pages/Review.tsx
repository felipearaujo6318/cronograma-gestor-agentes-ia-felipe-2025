import React from 'react';
import { GeneralNote, TaskNote, ScheduleData } from '@/types';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';

interface ReviewTabProps {
  generalNotes: GeneralNote[];
  taskNotes: TaskNote[];
  scheduleData: ScheduleData;
  onMarkAsReviewed: (noteId: string, type: 'general' | 'task') => void;
}

const ReviewTab: React.FC<ReviewTabProps> = ({ generalNotes, taskNotes, scheduleData, onMarkAsReviewed }) => {
  const now = new Date();

  const getTaskTitle = (taskId: string): string => {
    const parts = taskId.split('-');
    const weekNum = parseInt(parts[0]);
    const dayKey = parts[1];
    const taskIndex = parseInt(parts[2]) - 1;
    
    const week = scheduleData.semanas.find(s => s.numero === weekNum);
    if (week && week.dias[dayKey] && week.dias[dayKey].tarefas[taskIndex]) {
      return week.dias[dayKey].tarefas[taskIndex];
    }
    return "Tarefa desconhecida";
  };

  const notesToReview = [
    ...generalNotes
      .filter(note => note.next_review_at && new Date(note.next_review_at) <= now)
      .map(note => ({ ...note, type: 'general' as const })),
    ...Object.values(taskNotes)
      .filter(note => note.next_review_at && new Date(note.next_review_at) <= now)
      .map(note => ({ ...note, type: 'task' as const, id: note.task_id })),
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-teal-500/10 p-6 rounded-lg border border-teal-500/20">
        <h2 className="text-2xl font-bold">🧠 Fila de Revisão</h2>
        <p className="text-muted-foreground">Revise estas anotações para fortalecer seu conhecimento.</p>
      </div>

      <div className="bg-card p-6 rounded-lg border">
        {notesToReview.length > 0 ? (
          <div className="space-y-4">
            {notesToReview.map(note => (
              <div key={`${note.type}-${note.id}`} className="bg-secondary p-4 rounded-md border">
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    {note.type === 'task' && (
                      <p className="text-xs font-semibold text-primary mb-2">
                        Tarefa: {getTaskTitle(note.id)}
                      </p>
                    )}
                    <p className="text-sm whitespace-pre-wrap break-words">{note.content}</p>
                  </div>
                  <Button onClick={() => onMarkAsReviewed(note.id, note.type)}>
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Marcar como Revisado
                  </Button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground py-8">
            Nenhuma anotação para revisar hoje. Bom trabalho!
          </p>
        )}
      </div>
    </div>
  );
};

export default ReviewTab;