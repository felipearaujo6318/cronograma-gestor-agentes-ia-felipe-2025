import { useState, useEffect, useMemo } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { scheduleData } from '@/data/schedule';
import { Achievement, CompletedTasks, Notes, GeneralNote, LearningResource } from '@/types';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Overview from '@/pages/Overview';
import WeekView from '@/pages/WeekView';
import NotesTab from '@/pages/Notes';
import Login from '@/pages/Login';

function App() {
  const { session, loading, user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [completedTasks, setCompletedTasks] = useState<CompletedTasks>({});
  const [notes, setNotes] = useState<Notes>({});
  const [generalNotes, setGeneralNotes] = useState<GeneralNote[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [learningResources, setLearningResources] = useState<LearningResource[]>([]);

  useEffect(() => {
    if (session) {
      const fetchData = async () => {
        // Fetch Completed Tasks
        const { data: tasksData, error: tasksError } = await supabase.from('completed_tasks').select('task_id');
        if (tasksError) console.error('Error fetching tasks:', tasksError);
        else setCompletedTasks(tasksData.reduce((acc, task) => ({ ...acc, [task.task_id]: true }), {}));

        // Fetch Task Notes
        const { data: notesData, error: notesError } = await supabase.from('task_notes').select('task_id, content');
        if (notesError) console.error('Error fetching notes:', notesError);
        else setNotes(notesData.reduce((acc, note) => ({ ...acc, [note.task_id]: note.content }), {}));

        // Fetch General Notes
        const { data: generalNotesData, error: generalNotesError } = await supabase.from('general_notes').select('id, content, created_at').order('created_at', { ascending: false });
        if (generalNotesError) console.error('Error fetching general notes:', generalNotesError);
        else setGeneralNotes(generalNotesData.map(n => ({ ...n, createdAt: n.created_at })));

        // Fetch Achievements
        const { data: achievementsData, error: achievementsError } = await supabase.from('achievements').select('achievement_type, achieved_at');
        if (achievementsError) console.error('Error fetching achievements:', achievementsError);
        else setAchievements(achievementsData.map(a => ({ icon: a.achievement_type.split(' ')[0], text: a.achievement_type.substring(a.achievement_type.indexOf(' ') + 1), timestamp: new Date(a.achieved_at).getTime() })));
        
        // Fetch Learning Resources
        const { data: resourcesData, error: resourcesError } = await supabase.from('learning_resources').select('*').order('created_at', { ascending: false });
        if (resourcesError) console.error('Error fetching learning resources:', resourcesError);
        else setLearningResources(resourcesData);
      };
      fetchData();
    }
  }, [session]);

  const totalTasks = useMemo(() => {
    return scheduleData.semanas.reduce((total, week) => {
      return total + Object.values(week.dias).reduce((weekTotal, day) => weekTotal + day.tarefas.length, 0);
    }, 0);
  }, []);

  const completedTasksCount = Object.keys(completedTasks).length;
  const overallProgress = totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;

  const addAchievement = async (icon: string, text: string) => {
    const achievementText = `${icon} ${text}`;
    if (!achievements.find(a => a.text === text)) {
      setAchievements(prev => [...prev, { icon, text, timestamp: Date.now() }]);
      await supabase.from('achievements').insert({ achievement_type: achievementText });
    }
  };

  const handleTaskToggle = async (taskId: string, isCompleted: boolean) => {
    if (!user) return;
    if (isCompleted) {
      setCompletedTasks(prev => ({ ...prev, [taskId]: true }));
      await supabase.from('completed_tasks').insert({ task_id: taskId, user_id: user.id });
    } else {
      setCompletedTasks(prev => {
        const newTasks = { ...prev };
        delete newTasks[taskId];
        return newTasks;
      });
      await supabase.from('completed_tasks').delete().match({ task_id: taskId, user_id: user.id });
    }
  };

  const handleAddResource = async (resource: Omit<LearningResource, 'id' | 'user_id'>) => {
    if (!user) return;
    const { data, error } = await supabase.from('learning_resources').insert({ ...resource, user_id: user.id }).select().single();
    if (error) console.error('Error adding resource:', error);
    else setLearningResources(prev => [data, ...prev]);
  };

  const handleDeleteResource = async (resourceId: string) => {
    const { error } = await supabase.from('learning_resources').delete().match({ id: resourceId });
    if (error) console.error('Error deleting resource:', error);
    else setLearningResources(prev => prev.filter(r => r.id !== resourceId));
  };

  const renderContent = () => {
    if (activeTab === 'overview') {
      return <Overview scheduleData={scheduleData} completedTasks={completedTasks} setActiveTab={setActiveTab} />;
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
        learningResources={learningResources.filter(r => r.week_number === weekNum)}
        onAddResource={handleAddResource}
        onDeleteResource={handleDeleteResource}
      />;
    }
    if (activeTab === 'notes') {
      return <NotesTab generalNotes={generalNotes} setGeneralNotes={setGeneralNotes} achievements={achievements} />;
    }
    return null;
  };

  const MainApp = () => (
    <div className="min-h-screen flex flex-col font-sans bg-background text-foreground">
      <Header title="🧭 CRONOGRAMA COMPLETO – 6 SEMANAS DE TRACIONAMENTO EM AUTOMAÇÕES + IA (n8n)" subtitle={scheduleData.objetivo_geral} overallProgress={overallProgress} />
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 py-8">
        <div className="container">{renderContent()}</div>
      </main>
      <Footer />
    </div>
  );

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/login" element={!session ? <Login /> : <Navigate to="/" />} />
        <Route path="/" element={session ? <MainApp /> : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;