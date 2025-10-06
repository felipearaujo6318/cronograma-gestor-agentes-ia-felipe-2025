import React from 'react';
import { ScheduleData, CompletedTasks, Notes, GeneralNote, LearningResource } from '@/types';
import ProgressDashboard from '@/components/ProgressDashboard';

interface OverviewProps {
  scheduleData: ScheduleData;
  completedTasks: CompletedTasks;
  setActiveTab: (tab: string) => void;
  notes: Notes;
  generalNotes: GeneralNote[];
  learningResources: LearningResource[];
}

const Overview: React.FC<OverviewProps> = ({ scheduleData, completedTasks, setActiveTab, notes, generalNotes, learningResources }) => {
  const { rotina_semanal, regras_de_ouro, semanas } = scheduleData;

  const calculateWeekProgress = (weekNum: number) => {
    const week = semanas.find(s => s.numero === weekNum);
    if (!week) return 0;
    const weekTasks = Object.values(week.dias).reduce((acc, day) => acc + day.tarefas.length, 0);
    const completedWeekTasks = Object.keys(completedTasks).filter(key => key.startsWith(`${weekNum}-`)).length;
    return weekTasks > 0 ? Math.round((completedWeekTasks / weekTasks) * 100) : 0;
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <ProgressDashboard 
        scheduleData={scheduleData}
        completedTasks={completedTasks}
        notes={notes}
        generalNotes={generalNotes}
        learningResources={learningResources}
      />

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-green-500/10 p-6 rounded-lg border border-green-500/20">
          <h3 className="text-xl font-bold mb-4">📅 Rotina Semanal</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
            <div>
              <div className="font-semibold">Segunda a Sexta</div>
              <div className="text-lg font-bold text-primary">{rotina_semanal.segunda_a_sexta}</div>
            </div>
            <div>
              <div className="font-semibold">Sábado</div>
              <div className="text-lg font-bold text-primary">{rotina_semanal.sabado}</div>
            </div>
            <div>
              <div className="font-semibold">Domingo</div>
              <div className="text-lg font-bold text-primary">{rotina_semanal.domingo}</div>
            </div>
          </div>
        </div>
        <div className="bg-yellow-500/10 p-6 rounded-lg border border-yellow-500/20">
          <h3 className="text-xl font-bold mb-4">⚡ Regras de Ouro</h3>
          <ul className="space-y-2">
            {regras_de_ouro.map((rule, index) => (
              <li key={index} className="p-3 bg-card rounded-md border-l-4 border-primary text-sm">
                {rule}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {semanas.map(week => {
          const progress = calculateWeekProgress(week.numero);
          return (
            <div
              key={week.numero}
              className="bg-card p-6 rounded-lg border hover:border-primary hover:shadow-lg transition-all cursor-pointer"
              onClick={() => setActiveTab(`week-${week.numero}`)}
            >
              <h4 className="font-bold text-primary mb-2">🔹 SEMANA {week.numero}</h4>
              <h5 className="font-semibold mb-2">{week.titulo}</h5>
              <p className="text-sm text-muted-foreground mb-4">{week.meta}</p>
              <div className="flex items-center gap-3">
                <div className="flex-1 h-2 bg-secondary rounded-full">
                  <div className="h-2 bg-primary rounded-full" style={{ width: `${progress}%` }}></div>
                </div>
                <span className="text-xs font-bold text-primary w-8">{progress}%</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Overview;