import { useMemo } from 'react';
import { scheduleData } from '@/data/schedule';
import useLocalStorage from '@/hooks/useLocalStorage';
import { Achievement, CompletedTasks, Notes, GeneralNote } from '@/types';

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Overview from '@/pages/Overview';
import WeekView from '@/pages/WeekView';
import NotesTab from '@/pages/Notes';

function App() {
  const [activeTab, setActiveTab] = useLocalStorage('activeTab', 'overview');
  const [completedTasks, setCompletedTasks] = useLocalStorage<CompletedTasks>('completedTasks', {});
  const [notes, setNotes] = useLocalStorage<Notes>('notes', {});
  const [generalNotes, setGeneralNotes] = useLocalStorage<GeneralNote[]>('generalNotes', []);
  const [achievements, setAchievements] = useLocalStorage<Achievement[]>('achievements', [
    { icon: '🚀', text: 'Bem-vindo ao cronograma de 6 semanas!' },
    { icon: '📚', text: 'Aplicação carregada com sucesso!' }
  ]);

  const totalTasks = useMemo(() => {
    return scheduleData.semanas.reduce((total, week) => {
      return total + Object.values(week.dias).reduce((weekTotal, day) => weekTotal + day.tarefas.length, 0);
    }, 0);
  }, []);

  const completedTasksCount = Object.keys(completedTasks).length;
  const overallProgress = totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;

  const addAchievement = (icon: string, text: string) => {
    if (!achievements.find(a => a.text === text)) {
      setAchievements(prev => [...prev, { icon, text, timestamp: Date.now() }]);
    }
  };

  const handleTaskToggle = (taskId: string, isCompleted: boolean) => {
    setCompletedTasks(prev => {
      const newTasks = { ...prev };
      if (isCompleted) {
        newTasks[taskId] = true;
      } else {
        delete newTasks[taskId];
      }
      return newTasks;
    });
  };

  const renderContent = () => {
    if (activeTab === 'overview') {
      return <Overview 
        scheduleData={scheduleData} 
        completedTasks={completedTasks}
        setActiveTab={setActiveTab}
      />;
    }
    if (activeTab.startsWith('week-')) {
      const weekNum = parseInt(activeTab.split('-')[1]);
      const weekData = scheduleData.semanas.find(s => s.numero === weekNum);
      if (!weekData) return <div>Semana não encontrada.</div>;
      return <WeekView 
        weekData={weekData}
        completedTasks={completedTasks}
        notes={notes}
        onTaskToggle={handleTaskToggle}
        setNotes={setNotes}
        addAchievement={addAchievement}
      />;
    }
    if (activeTab === 'notes') {
      return <NotesTab 
        generalNotes={generalNotes}
        setGeneralNotes={setGeneralNotes}
        achievements={achievements}
      />;
    }
    return null;
  };

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background text-foreground">
      <Header
        title="🧭 CRONOGRAMA COMPLETO – 6 SEMANAS DE TRACIONAMENTO EM AUTOMAÇÕES + IA (n8n)"
        subtitle={scheduleData.objetivo_geral}
        overallProgress={overallProgress}
      />
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 py-8">
        <div className="container">
          {renderContent()}
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default App;