import { useState, useEffect, useMemo, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { scheduleData } from '@/data/schedule';
import { Achievement, CompletedTasks, Notes, GeneralNote, LearningResource, TaskNote, DisplayAchievement } from '@/types';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { calculateNextReviewDate } from '@/lib/srs';

import Header from '@/components/Header';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import Overview from '@/pages/Overview';
import WeekView from '@/pages/WeekView';
import NotesTab from '@/pages/Notes';
import Login from '@/pages/Login';
import ReviewTab from '@/pages/Review';

// Definição de todas as conquistas possíveis
const ACHIEVEMENT_MAP: { [key: string]: { icon: string; baseText: string; repeatable?: boolean } } = {
  TASK_NOTE_SAVED: { icon: '📝', baseText: 'Anotação salva com sucesso!', repeatable: true },
  GENERAL_NOTE_SAVED: { icon: '📝', baseText: 'Anotação geral salva com sucesso!', repeatable: true },
  DAILY_COMPLETED: { icon: '🏆', baseText: 'Dia completo!', repeatable: true }, // Será dinâmico (ex: 'Dia completo! Segunda')
  NOTES_1: { icon: '✍️', baseText: 'Primeira Anotação!' },
  NOTES_5: { icon: '📜', baseText: 'Escritor Iniciante' },
  NOTES_10: { icon: '✍️✨', baseText: 'Mestre das Anotações' },
  DAYS_1: { icon: '✅', baseText: 'Primeiro Dia Completo!' },
  DAYS_3: { icon: '🎯', baseText: 'Três Dias de Foco!' },
  DAYS_5: { icon: '🌟', baseText: 'Semana Produtiva!' },
};

// Limiares para conquistas de quantidade
const NOTE_THRESHOLDS = [1, 5, 10];
const DAY_THRESHOLDS = [1, 3, 5];

function App() {
  const { session, loading, user } = useAuth();
  const userId = user?.id;
  const [activeTab, setActiveTab] = useState('overview');
  const [completedTasks, setCompletedTasks] = useState<CompletedTasks>({});
  const [notes, setNotes] = useState<Notes>({});
  const [generalNotes, setGeneralNotes] = useState<GeneralNote[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]); // Armazena dados brutos do Supabase
  const [learningResources, setLearningResources] = useState<LearningResource[]>([]);
  
  // Estado para controlar o formulário de adicionar recurso
  const [addingResourceForWeek, setAddingResourceForWeek] = useState<number | null>(null);
  const [newResourceData, setNewResourceData] = useState({ url: '', title: '', description: '' });

  const handleResourceInputChange = (field: keyof typeof newResourceData, value: string) => {
    setNewResourceData(prev => ({ ...prev, [field]: value }));
  };


  // Conquistas formatadas para exibição
  const displayAchievements: DisplayAchievement[] = useMemo(() => {
    return achievements.map(ach => {
      const def = ACHIEVEMENT_MAP[ach.achievement_type.split('_')[0]] || ACHIEVEMENT_MAP[ach.achievement_type]; // Tenta pegar o tipo base ou o tipo completo
      let text = def?.baseText || ach.achievement_type;
      let icon = def?.icon || '✨';

      // Ajusta o texto para conquistas dinâmicas como "Dia completo! Segunda"
      if (ach.achievement_type.startsWith('DAILY_COMPLETED_')) {
        const dayPart = ach.achievement_type.split('_').slice(2).join(' ');
        text = `${def?.baseText || 'Dia completo!'} ${dayPart}`;
      } else if (ach.achievement_type.startsWith('NOTES_')) {
        const count = ach.achievement_type.split('_')[1];
        text = `${def?.baseText || 'Conquista de Anotações'} (${count} notas)`;
      } else if (ach.achievement_type.startsWith('DAYS_')) {
        const count = ach.achievement_type.split('_')[1];
        text = `${def?.baseText || 'Conquista de Dias'} (${count} dias)`;
      }

      return {
        icon,
        text,
        timestamp: new Date(ach.achieved_at).getTime(),
      };
    });
  }, [achievements]);

  const totalTasks = useMemo(() => scheduleData.semanas.reduce((total, week) => total + Object.values(week.dias).reduce((weekTotal, day) => weekTotal + day.tarefas.length, 0), 0), []);
  const completedTasksCount = Object.keys(completedTasks).length;
  const overallProgress = totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;

  // Função para adicionar conquistas
  const addAchievement = useCallback(async (typeId: string, dynamicPart?: string) => {
    if (!userId) return;

    const achievementKey = dynamicPart ? `${typeId}_${dynamicPart.replace(/\s/g, '_')}`.toUpperCase() : typeId;
    const def = ACHIEVEMENT_MAP[typeId];

    // Para conquistas não repetíveis, verifica no banco de dados se já foi concedida
    if (!def?.repeatable) {
      const { data: existingAchievement, error: checkError } = await supabase
        .from('achievements')
        .select('id')
        .eq('user_id', userId)
        .eq('achievement_type', achievementKey)
        .limit(1)
        .single();

      if (checkError && checkError.code !== 'PGRST116') { // PGRST116: "O resultado contém 0 linhas" - não é um erro para nós
        console.error('Error checking for achievement:', checkError);
        return;
      }
      
      if (existingAchievement) {
        return; // Conquista já existe, não faz nada
      }
    }

    const { data, error } = await supabase.from('achievements').insert({
      user_id: userId,
      achievement_type: achievementKey,
    }).select().single();

    if (error) {
      console.error('Error adding achievement:', error);
    } else if (data) {
      // Atualiza o estado local para refletir a nova conquista imediatamente
      setAchievements(prev => [...prev, data]);
    }
  }, [userId]);

  // Funções para verificar conquistas de quantidade
  const checkNoteAchievements = useCallback(async () => {
    if (!userId) return;
    const { count: taskNotesCount, error: taskNotesError } = await supabase.from('task_notes').select('*', { count: 'exact' }).eq('user_id', userId);
    const { count: generalNotesCount, error: generalNotesError } = await supabase.from('general_notes').select('*', { count: 'exact' }).eq('user_id', userId);

    if (taskNotesError || generalNotesError) {
      console.error('Error counting notes:', taskNotesError || generalNotesError);
      return;
    }

    const totalNotes = (taskNotesCount || 0) + (generalNotesCount || 0);

    for (const threshold of NOTE_THRESHOLDS) {
      if (totalNotes >= threshold) {
        await addAchievement(`NOTES_${threshold}`);
      }
    }
  }, [userId, addAchievement]);

  const checkDayAchievements = useCallback(async () => {
    if (!userId) return;
    const { data: completedDays, error: daysError } = await supabase.from('achievements').select('achievement_type').eq('user_id', userId).like('achievement_type', 'DAILY_COMPLETED_%');

    if (daysError) {
      console.error('Error fetching completed days:', daysError);
      return;
    }

    const uniqueCompletedDays = new Set(completedDays.map(a => a.achievement_type));
    const totalUniqueDays = uniqueCompletedDays.size;

    for (const threshold of DAY_THRESHOLDS) {
      if (totalUniqueDays >= threshold) {
        await addAchievement(`DAYS_${threshold}`);
      }
    }
  }, [userId, addAchievement]);


  useEffect(() => {
    if (userId) {
      const fetchData = async () => {
        const { data: tasksData, error: tasksError } = await supabase.from('completed_tasks').select('task_id').eq('user_id', userId);
        if (tasksError) console.error('Error fetching tasks:', tasksError);
        else setCompletedTasks(tasksData.reduce((acc, task) => ({ ...acc, [task.task_id]: true }), {}));

        const { data: notesData, error: notesError } = await supabase.from('task_notes').select('task_id, content, next_review_at, review_stage').eq('user_id', userId);
        if (notesError) console.error('Error fetching notes:', notesError);
        else setNotes(notesData.reduce((acc, note) => ({ ...acc, [note.task_id]: note }), {}));

        const { data: generalNotesData, error: generalNotesError } = await supabase.from('general_notes').select('id, content, created_at, next_review_at, review_stage').eq('user_id', userId).order('created_at', { ascending: false });
        if (generalNotesError) console.error('Error fetching general notes:', generalNotesError);
        else setGeneralNotes(generalNotesData.map(n => ({ ...n, createdAt: n.created_at })));

        const { data: achievementsData, error: achievementsError } = await supabase.from('achievements').select('id, user_id, achievement_type, achieved_at').eq('user_id', userId);
        if (achievementsError) console.error('Error fetching achievements:', achievementsError);
        else setAchievements(achievementsData);
        
        const { data: resourcesData, error: resourcesError } = await supabase.from('learning_resources').select('*').eq('user_id', userId).order('created_at', { ascending: false });
        if (resourcesError) console.error('Error fetching learning resources:', resourcesError);
        else setLearningResources(resourcesData);

        // Após carregar todos os dados, verificar as conquistas de quantidade
        await checkNoteAchievements();
        await checkDayAchievements();
      };
      fetchData();
    } else {
      // Limpa o estado ao fazer logout para evitar mostrar dados do usuário anterior
      setCompletedTasks({});
      setNotes({});
      setGeneralNotes([]);
      setAchievements([]);
      setLearningResources([]);
    }
  }, [userId, checkNoteAchievements, checkDayAchievements]);

  const handleTaskToggle = async (taskId: string, isCompleted: boolean) => {
    if (!userId) return;
    if (isCompleted) {
      setCompletedTasks(prev => ({ ...prev, [taskId]: true }));
      await supabase.from('completed_tasks').insert({ task_id: taskId, user_id: userId });
    } else {
      const newTasks = { ...completedTasks };
      delete newTasks[taskId];
      setCompletedTasks(newTasks);
      await supabase.from('completed_tasks').delete().match({ task_id: taskId, user_id: userId });
    }
  };

  const handleAddResource = async (resource: Omit<LearningResource, 'id' | 'user_id'>) => {
    if (!userId) return;
    const { data, error } = await supabase.from('learning_resources').insert({ ...resource, user_id: userId }).select().single();
    if (error) {
      console.error('Error adding resource:', error);
    } else {
      setLearningResources(prev => [data, ...prev]);
      setAddingResourceForWeek(null); // Fecha o formulário
      setNewResourceData({ url: '', title: '', description: '' }); // Limpa os dados
    }
  };

  const handleEditResource = async (resourceId: string, updatedData: Partial<Omit<LearningResource, 'id' | 'user_id'>>) => {
    if (!userId) return;
    const { data, error } = await supabase
      .from('learning_resources')
      .update(updatedData)
      .match({ id: resourceId })
      .select()
      .single();
  
    if (error) {
      console.error('Error updating resource:', error);
    } else {
      setLearningResources(prev =>
        prev.map(r => (r.id === resourceId ? data : r))
      );
    }
  };

  const handleDeleteResource = async (resourceId: string) => {
    const { error } = await supabase.from('learning_resources').delete().match({ id: resourceId });
    if (error) console.error('Error deleting resource:', error);
    else setLearningResources(prev => prev.filter(r => r.id !== resourceId));
  };

  const handleToggleReview = async (noteId: string, type: 'general' | 'task', currentNote: GeneralNote | TaskNote | undefined) => {
    const isCurrentlyInReview = currentNote?.next_review_at;
    const tableName = type === 'general' ? 'general_notes' : 'task_notes';
    const idColumn = type === 'general' ? 'id' : 'task_id';

    const updatedData = isCurrentlyInReview
      ? { next_review_at: null, review_stage: 0 }
      : { next_review_at: new Date().toISOString(), review_stage: 1 };

    const { error } = await supabase.from(tableName).update(updatedData).match({ [idColumn]: noteId });

    if (error) {
      console.error(`Error toggling review for ${type} note:`, error);
    } else {
      if (type === 'general') {
        setGeneralNotes(prev => prev.map(n => n.id === noteId ? { ...n, ...updatedData } : n));
      } else {
        setNotes(prev => ({ ...prev, [noteId]: { ...prev[noteId], ...updatedData } }));
      }
    }
  };

  const handleMarkAsReviewed = async (noteId: string, type: 'general' | 'task') => {
    const tableName = type === 'general' ? 'general_notes' : 'task_notes';
    const idColumn = type === 'general' ? 'id' : 'task_id';
    
    const currentNote = type === 'general'
      ? generalNotes.find(n => n.id === noteId)
      : notes[noteId];

    if (!currentNote) return;

    const newStage = currentNote.review_stage + 1;
    const nextReviewDate = calculateNextReviewDate(newStage -1);
    const updatedData = { next_review_at: nextReviewDate.toISOString(), review_stage: newStage };

    const { error } = await supabase.from(tableName).update(updatedData).match({ [idColumn]: noteId });

    if (error) {
      console.error(`Error marking ${type} note as reviewed:`, error);
    } else {
      if (type === 'general') {
        setGeneralNotes(prev => prev.map(n => n.id === noteId ? { ...n, ...updatedData } : n));
      } else {
        setNotes(prev => ({ ...prev, [noteId]: { ...prev[noteId], ...updatedData } }));
      }
    }
  };

  const renderContent = () => {
    if (activeTab === 'overview') return <Overview 
      scheduleData={scheduleData} 
      completedTasks={completedTasks} 
      setActiveTab={setActiveTab} 
      notes={notes}
      generalNotes={generalNotes}
      learningResources={learningResources}
    />;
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
        onEditResource={handleEditResource}
        onToggleReview={handleToggleReview}
        checkNoteAchievements={checkNoteAchievements}
        checkDayAchievements={checkDayAchievements}
        addingResourceForWeek={addingResourceForWeek}
        setAddingResourceForWeek={setAddingResourceForWeek}
        newResourceData={newResourceData}
        onResourceInputChange={handleResourceInputChange}
      />;
    }
    if (activeTab === 'notes') return <NotesTab 
      generalNotes={generalNotes} 
      setGeneralNotes={setGeneralNotes} 
      achievements={displayAchievements} // Passa as conquistas formatadas
      onToggleReview={handleToggleReview}
      addAchievement={addAchievement} // Passa a função de adicionar conquista
      checkNoteAchievements={checkNoteAchievements} // Passa a função de verificação
    />;
    if (activeTab === 'review') return <ReviewTab generalNotes={generalNotes} taskNotes={Object.values(notes)} scheduleData={scheduleData} onMarkAsReviewed={handleMarkAsReviewed} />;
    return null;
  };

  const MainApp = () => (
    <div className="min-h-screen flex flex-col font-sans bg-background text-foreground">
      <Header title="🧭 CRONOGRAMA COMPLETO – 6 SEMANAS DE TRACIONAMENTO EM AUTOMAÇÕES + IA (n8n)" subtitle={scheduleData.objetivo_geral} overallProgress={overallProgress} />
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 py-8"><div className="container">{renderContent()}</div></main>
      <Footer />
    </div>
  );

  if (loading) return <div className="min-h-screen flex items-center justify-center">Carregando...</div>;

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