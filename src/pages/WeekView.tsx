import React from 'react';
import { Week, CompletedTasks, Notes, Achievement } from '@/types';
import { cn } from '@/lib/utils';

interface WeekViewProps {
  weekData: Week;
  completedTasks: CompletedTasks;
  notes: Notes;
  onTaskToggle: (taskId: string, isCompleted: boolean) => void;
  setNotes: React.Dispatch<React.SetStateAction<Notes>>;
  addAchievement: (icon: string, text: string) => void;
}

const formatDayName = (dayKey: string) => {
  const dayNames: { [key: string]: string } = {
    'segunda': 'Segunda', 'terca': 'Terça', 'quarta': 'Quarta', 'quinta': 'Quinta',
    'sexta': 'Sexta', 'sabado': 'Sábado', 'domingo': 'Domingo',
    'segunda_a_quinta': 'Segunda a Quinta', 'sexta_a_domingo': 'Sexta a Domingo'
  };
  return dayNames[dayKey] || dayKey;
};

const WeekView: React.FC<WeekViewProps> = ({ weekData, completedTasks, notes, onTaskToggle, setNotes, addAchievement }) => {
  
  const handleNoteChange = (dayKey: string, value: string) => {
    const noteId = `${weekData.numero}-${dayKey}`;
    setNotes(prev => ({ ...prev, [noteId]: value }));
  };

  const checkDailyCompletion = (dayKey: string) => {
    const dayTasks = weekData.dias[dayKey].tarefas;
    const allDayTasksCompleted = dayTasks.every((_, index) => completedTasks[`${weekData.numero}-${dayKey}-${index + 1}`]);
    
    if (allDayTasksCompleted) {
      addAchievement(`🏆 Dia completo!`, `Todas as tarefas de ${formatDayName(dayKey)} da semana ${weekData.numero} concluídas!`);
    }
  };

  return (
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Object.entries(weekData.dias).map(([dayKey, dayData]) => (
          <div key={dayKey} className="bg-card p-6 rounded-lg border">
            <h4 className="font-bold text-primary pb-2 mb-4 border-b-2">
              {formatDayName(dayKey)} {dayData.horario ? `(${dayData.horario})` : ''}
            </h4>
            <div className="space-y-3 mb-4">
              {dayData.tarefas.map((tarefa, index) => {
                const taskId = `${weekData.numero}-${dayKey}-${index + 1}`;
                const isCompleted = !!completedTasks[taskId];
                return (
                  <label
                    key={index}
                    className={cn(
                      "flex items-start gap-3 p-3 rounded-md cursor-pointer transition-colors border",
                      isCompleted ? "bg-green-500/10 border-green-500/20" : "bg-background hover:bg-secondary"
                    )}
                  >
                    <input
                      type="checkbox"
                      className="mt-1 h-4 w-4 accent-primary"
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
                );
              })}
            </div>
            <textarea
              className="w-full min-h-[80px] p-3 border rounded-md text-sm bg-background resize-y focus:ring-2 focus:ring-primary focus:outline-none"
              placeholder="Anotações do dia..."
              value={notes[`${weekData.numero}-${dayKey}`] || ''}
              onChange={(e) => handleNoteChange(dayKey, e.target.value)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeekView;