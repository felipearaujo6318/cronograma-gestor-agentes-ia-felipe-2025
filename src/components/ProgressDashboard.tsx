import React, { useMemo } from 'react';
import { ScheduleData, CompletedTasks, Notes, GeneralNote, LearningResource } from '@/types';
import { BookOpen, Link, CalendarCheck } from 'lucide-react';

interface ProgressDashboardProps {
  scheduleData: ScheduleData;
  completedTasks: CompletedTasks;
  notes: Notes;
  generalNotes: GeneralNote[];
  learningResources: LearningResource[];
}

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: number | string }> = ({ icon, label, value }) => (
  <div className="bg-card p-6 rounded-lg border flex items-center gap-4">
    <div className="bg-primary/10 p-3 rounded-md text-primary">
      {icon}
    </div>
    <div>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </div>
  </div>
);

const ProgressDashboard: React.FC<ProgressDashboardProps> = ({ completedTasks, notes, generalNotes, learningResources }) => {
  const totalNotes = useMemo(() => {
    const taskNotesCount = Object.values(notes).filter(note => note.content?.trim()).length;
    return taskNotesCount + generalNotes.length;
  }, [notes, generalNotes]);

  const totalResources = useMemo(() => learningResources.length, [learningResources]);

  const daysStudied = useMemo(() => {
    const uniqueDays = new Set(
      Object.keys(completedTasks).map(taskId => {
        const [week, day] = taskId.split('-');
        return `${week}-${day}`;
      })
    );
    return uniqueDays.size;
  }, [completedTasks]);

  return (
    <div className="mb-8">
      <h2 className="text-2xl font-bold mb-4">Painel de Progresso</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard icon={<BookOpen className="h-6 w-6" />} label="Anotações Criadas" value={totalNotes} />
        <StatCard icon={<Link className="h-6 w-6" />} label="Recursos Adicionados" value={totalResources} />
        <StatCard icon={<CalendarCheck className="h-6 w-6" />} label="Dias de Estudo" value={daysStudied} />
      </div>
    </div>
  );
};

export default ProgressDashboard;