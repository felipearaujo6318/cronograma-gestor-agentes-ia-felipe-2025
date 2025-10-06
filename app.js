// Application data
const scheduleData = {
  "objetivo_geral": "Construir um agente de vendas via WhatsApp 100% funcional, dominando n8n, APIs, Supabase e OpenAI, e criando um fluxo real de conversão pro projeto do meu amigo",
  "rotina_semanal": {
    "segunda_a_sexta": "21h às 00h (3h)",
    "sabado": "4-5h",
    "domingo": "5-6h (revisão + prática intensiva)"
  },
  "regras_de_ouro": [
    "Nunca assiste vídeo passivamente → pausa, aplica e anota",
    "Sempre finaliza o dia com um print ou anotação no OneNote",
    "Cada erro é uma microvitória se tu documentar o que aprendeu",
    "Domingo = reflexão + planejamento da próxima semana"
  ],
  "semanas": [
    {
      "numero": 1,
      "titulo": "Fundamentos Mentais e Técnicos",
      "meta": "entender o ecossistema e preparar o terreno",
      "modulos": ["Módulo 1.1: Fundamentos de Automações e Agentes IA", "Módulo 1.2: Fundamentos de Agentes IA No-Code"],
      "objetivo_aprendizado": "Compreender conceitos essenciais — API, Webhook, JSON, Automação e LLM"
    },
    {
      "numero": 2,
      "titulo": "Domínio do n8n e mentalidade prática",
      "meta": "entender nodes, lógica e estrutura",
      "modulos": ["Módulo 2.1: Fundamentos do n8n"],
      "dias": {
        "segunda": {
          "horario": "21h-00h",
          "tarefas": [
            "21h00–22h00 → Módulo 2.1.1: interface e nodes",
            "22h00–22h30 → Testar: node HTTP Request",
            "22h30–23h30 → Registrar erro e correção no OneNote",
            "23h30–00h → Print e anotações rápidas"
          ]
        },
        "terca": {
          "horario": "21h-00h",
          "tarefas": [
            "21h–21h40 → Módulo 2.1.2: Triggers, If, Set e Merge",
            "21h40–22h40 → Criar automação 'Webhook → E-mail → Confirmação'",
            "22h40–00h → Desenhar o fluxo no Excalidraw"
          ]
        },
        "quarta": {
          "horario": "21h-00h",
          "tarefas": [
            "21h–21h50 → Módulo 2.1.3 (Data e JSON)",
            "21h50–22h50 → Criar um fluxo simples de manipulação de JSON",
            "22h50–23h30 → Print + anotação: 'O que eu manipulei no JSON?'",
            "23h30–00h → Diário"
          ]
        },
        "quinta": {
          "horario": "21h-00h",
          "tarefas": [
            "Revisão e prática livre: tenta recriar o fluxo do zero",
            "Se funcionar → microvitória anotada",
            "Se der erro → registra o motivo"
          ]
        },
        "sexta": {
          "horario": "21h-00h",
          "tarefas": [
            "Consolidação no OneNote",
            "Planejar fluxo do projeto real (WhatsApp → venda)"
          ]
        },
        "sabado": {
          "horario": "4-5h",
          "tarefas": [
            "Refazer exercícios do módulo 2.1",
            "Montar blueprint do fluxo real"
          ]
        },
        "domingo": {
          "horario": "5-6h",
          "tarefas": [
            "Revisão geral",
            "Atualizar diário de progresso e preparar Semana 3"
          ]
        }
      }
    },
    {
      "numero": 3,
      "titulo": "APIs e WhatsApp",
      "meta": "conectar Evolution API e criar automação funcional",
      "modulos": ["Módulo 2.2: Fluxo Mestre n8n"],
      "dias": {
        "segunda_a_quinta": {
          "horario": "21h-00h",
          "tarefas": [
            "Estudar integração da Evolution API",
            "Configurar Webhook e testar recebimento de mensagem",
            "Criar primeiro fluxo: Mensagem → Webhook → Resposta padrão",
            "Print e anotar resultado no OneNote"
          ]
        },
        "sexta": {
          "horario": "21h-00h",
          "tarefas": [
            "Testar respostas dinâmicas",
            "Documentar fluxo completo (prints + Excalidraw)"
          ]
        },
        "sabado": {
          "horario": "4-5h",
          "tarefas": [
            "Prática intensiva: testar 5 variações de resposta",
            "Corrigir erros",
            "Atualizar diário"
          ]
        },
        "domingo": {
          "horario": "5-6h",
          "tarefas": [
            "Revisar, otimizar e planejar Semana 4"
          ]
        }
      }
    },
    {
      "numero": 4,
      "titulo": "IA e Banco de Dados",
      "meta": "dar 'cérebro' pro fluxo",
      "modulos": ["Módulo 3.1", "parte do 2.2"],
      "dias": {
        "segunda_a_quinta": {
          "horario": "21h-00h",
          "tarefas": [
            "Criar conta OpenAI e testar API Key",
            "Conectar n8n → OpenAI",
            "Configurar Supabase e criar tabela 'Leads'",
            "Testar fluxo: mensagem → IA → grava no banco"
          ]
        },
        "sexta": {
          "horario": "21h-00h",
          "tarefas": [
            "Revisão e print de todo o processo"
          ]
        },
        "sabado": {
          "horario": "4-5h",
          "tarefas": [
            "Criar 3 prompts diferentes pro agente",
            "Testar e comparar resultados"
          ]
        },
        "domingo": {
          "horario": "5-6h",
          "tarefas": [
            "Revisão + ajustes + backup do fluxo"
          ]
        }
      }
    },
    {
      "numero": 5,
      "titulo": "Humanização e otimização",
      "meta": "tornar o agente natural e eficiente",
      "modulos": ["Módulo 2.3: Hacks e humanização"],
      "dias": {
        "segunda_a_quinta": {
          "horario": "21h-00h",
          "tarefas": [
            "Aplicar técnicas de tom e empatia",
            "Simular conversas reais",
            "Revisar tempos de resposta e ajustar"
          ]
        },
        "sexta_a_domingo": {
          "horario": "variado",
          "tarefas": [
            "Criar respostas diferentes para objeções",
            "Testar e refinar prompts",
            "Atualizar diário"
          ]
        }
      }
    },
    {
      "numero": 6,
      "titulo": "Encerramento e Produção",
      "meta": "fluxo completo e funcional",
      "modulos": ["Módulo 2.4", "3.3"],
      "dias": {
        "segunda_a_quinta": {
          "horario": "21h-00h",
          "tarefas": [
            "Integrar link de pagamento (Asaas ou checkout)",
            "Testar jornada completa: lead → proposta → venda"
          ]
        },
        "sexta_a_domingo": {
          "horario": "variado",
          "tarefas": [
            "Documentar tudo com prints e explicações",
            "Gerar PDF do portfólio (projeto WhatsApp)",
            "Escrever resumo final: 'O que aprendi nessas 6 semanas?' e 'Como posso monetizar isso agora?'"
          ]
        }
      }
    }
  ]
};

// Application state
let appState = {
  currentTab: 'overview',
  completedTasks: {},
  notes: {},
  achievements: []
};

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
  loadState();
  setupEventListeners();
  generateWeekContent();
  updateProgress();
  setupAchievements();
});

// Event listeners setup
function setupEventListeners() {
  // Tab navigation
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', function() {
      const targetTab = this.getAttribute('data-tab');
      switchTab(targetTab);
    });
  });

  // Task checkboxes
  document.addEventListener('change', function(e) {
    if (e.target.type === 'checkbox' && e.target.hasAttribute('data-week')) {
      handleTaskChange(e.target);
    }
  });

  // Notes textareas
  document.addEventListener('blur', function(e) {
    if (e.target.classList.contains('day-notes')) {
      saveNote(e.target);
    }
  });

  // Week overview cards
  document.querySelectorAll('.week-overview-card').forEach(card => {
    card.addEventListener('click', function() {
      const weekNum = this.getAttribute('data-week');
      switchTab(`week-${weekNum}`);
    });
  });
}

// Tab switching
function switchTab(tabName) {
  // Update nav tabs
  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

  // Update tab content
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });
  document.getElementById(tabName).classList.add('active');

  appState.currentTab = tabName;
  saveState();
}

// Handle task completion
function handleTaskChange(checkbox) {
  const week = checkbox.getAttribute('data-week');
  const day = checkbox.getAttribute('data-day');
  const task = checkbox.getAttribute('data-task');
  const taskId = `${week}-${day}-${task}`;

  if (checkbox.checked) {
    appState.completedTasks[taskId] = true;
    checkbox.closest('.task-item').classList.add('completed');
    
    // Add achievement for first completed task
    if (Object.keys(appState.completedTasks).length === 1) {
      addAchievement('🎯 Primeira tarefa concluída!', 'Parabéns por dar o primeiro passo!');
    }
    
    // Check for daily completion
    checkDailyCompletion(week, day);
    
  } else {
    delete appState.completedTasks[taskId];
    checkbox.closest('.task-item').classList.remove('completed');
  }

  updateProgress();
  saveState();
}

// Check if all tasks for a day are completed
function checkDailyCompletion(week, day) {
  const dayTasks = document.querySelectorAll(`input[data-week="${week}"][data-day="${day}"]`);
  const completedDayTasks = Array.from(dayTasks).filter(task => task.checked);
  
  if (dayTasks.length > 0 && completedDayTasks.length === dayTasks.length) {
    addAchievement(`🏆 Dia completo!`, `Todas as tarefas da ${day} da semana ${week} concluídas!`);
  }
}

// Save note
function saveNote(textarea) {
  const week = textarea.getAttribute('data-week');
  const day = textarea.getAttribute('data-day');
  const noteId = `${week}-${day}`;
  
  if (textarea.value.trim()) {
    appState.notes[noteId] = textarea.value;
  } else {
    delete appState.notes[noteId];
  }
  
  saveState();
}

// Update progress bars
function updateProgress() {
  // Overall progress
  const totalTasks = document.querySelectorAll('input[type="checkbox"][data-week]').length;
  const completedTasksCount = Object.keys(appState.completedTasks).length;
  const overallPercent = totalTasks > 0 ? Math.round((completedTasksCount / totalTasks) * 100) : 0;
  
  document.getElementById('overallProgress').style.width = `${overallPercent}%`;
  document.getElementById('overallProgressText').textContent = `${overallPercent}% completo`;

  // Week progress
  for (let i = 1; i <= 6; i++) {
    const weekTasks = document.querySelectorAll(`input[data-week="${i}"]`).length;
    const weekCompleted = Object.keys(appState.completedTasks).filter(key => key.startsWith(`${i}-`)).length;
    const weekPercent = weekTasks > 0 ? Math.round((weekCompleted / weekTasks) * 100) : 0;
    
    const weekFill = document.querySelector(`.week-progress__fill[data-week="${i}"]`);
    const weekText = document.querySelector(`.week-progress__text[data-week="${i}"]`);
    
    if (weekFill && weekText) {
      weekFill.style.width = `${weekPercent}%`;
      weekText.textContent = `${weekPercent}%`;
    }
  }
}

// Generate content for weeks 2-6
function generateWeekContent() {
  scheduleData.semanas.forEach(semana => {
    if (semana.numero > 1) {
      generateWeekTab(semana);
    }
  });
}

// Generate individual week tab
function generateWeekTab(weekData) {
  const weekNum = weekData.numero;
  const tabContent = document.getElementById(`week-${weekNum}`);
  const weekContent = tabContent.querySelector('.week-content');
  
  // Update header
  const header = weekContent.querySelector('.week-header .card__body');
  header.innerHTML = `
    <h2>🔹 SEMANA ${weekNum} — ${weekData.titulo}</h2>
    <p><strong>Meta:</strong> ${weekData.meta}</p>
    <div class="modules">
      <h4>📘 Conteúdo do PDF:</h4>
      <ul>
        ${weekData.modulos.map(modulo => `<li>${modulo}</li>`).join('')}
      </ul>
    </div>
  `;

  // Generate days content
  if (weekData.dias) {
    const daysGrid = document.createElement('div');
    daysGrid.className = 'days-grid';
    
    Object.entries(weekData.dias).forEach(([dayKey, dayData]) => {
      const dayCard = createDayCard(weekNum, dayKey, dayData);
      daysGrid.appendChild(dayCard);
    });
    
    // Replace simple week placeholder
    const simpleWeek = weekContent.querySelector('.simple-week');
    if (simpleWeek) {
      simpleWeek.replaceWith(daysGrid);
    }
  }
}

// Create day card
function createDayCard(weekNum, dayKey, dayData) {
  const dayCard = document.createElement('div');
  dayCard.className = 'day-card card';
  
  const dayName = formatDayName(dayKey);
  const horario = dayData.horario || '';
  
  dayCard.innerHTML = `
    <div class="card__body">
      <h4>${dayName} ${horario ? `(${horario})` : ''}</h4>
      <div class="tasks">
        ${dayData.tarefas.map((tarefa, index) => `
          <label class="task-item">
            <input type="checkbox" data-week="${weekNum}" data-day="${dayKey}" data-task="${index + 1}">
            <span>${tarefa}</span>
          </label>
        `).join('')}
      </div>
      <textarea class="day-notes" placeholder="Anotações do dia..." data-week="${weekNum}" data-day="${dayKey}"></textarea>
    </div>
  `;
  
  return dayCard;
}

// Format day names
function formatDayName(dayKey) {
  const dayNames = {
    'segunda': 'Segunda',
    'terca': 'Terça',
    'quarta': 'Quarta',
    'quinta': 'Quinta',
    'sexta': 'Sexta',
    'sabado': 'Sábado',
    'domingo': 'Domingo',
    'segunda_a_quinta': 'Segunda a Quinta',
    'sexta_a_domingo': 'Sexta a Domingo'
  };
  return dayNames[dayKey] || dayKey;
}

// Achievements system
function setupAchievements() {
  // Initial achievements
  const initialAchievements = [
    { icon: '🚀', text: 'Bem-vindo ao cronograma de 6 semanas!' },
    { icon: '📚', text: 'Aplicação carregada com sucesso!' }
  ];
  
  initialAchievements.forEach(achievement => {
    if (!appState.achievements.find(a => a.text === achievement.text)) {
      appState.achievements.push(achievement);
    }
  });
  
  updateAchievementsDisplay();
}

// Add achievement
function addAchievement(icon, text) {
  const achievement = { icon, text, timestamp: Date.now() };
  
  // Avoid duplicates
  if (!appState.achievements.find(a => a.text === text)) {
    appState.achievements.push(achievement);
    updateAchievementsDisplay();
    saveState();
    
    // Show notification (simple approach)
    showNotification(`${icon} ${text}`);
  }
}

// Update achievements display
function updateAchievementsDisplay() {
  const achievementsContainer = document.getElementById('achievements');
  if (!achievementsContainer) return;
  
  achievementsContainer.innerHTML = appState.achievements.map(achievement => `
    <div class="achievement-item">
      <span class="achievement-icon">${achievement.icon}</span>
      <span class="achievement-text">${achievement.text}</span>
    </div>
  `).join('');
}

// Show notification
function showNotification(message) {
  // Simple notification - could be enhanced with toast library
  console.log('Achievement unlocked:', message);
}

// Save notes functionality
function saveNotes() {
  const generalNotes = document.getElementById('generalNotes');
  if (generalNotes) {
    appState.notes['general'] = generalNotes.value;
    saveState();
    
    // Show feedback
    const btn = event.target;
    const originalText = btn.textContent;
    btn.textContent = '✅ Salvo!';
    btn.classList.add('status--success');
    
    setTimeout(() => {
      btn.textContent = originalText;
      btn.classList.remove('status--success');
    }, 2000);
  }
}

// State persistence
function saveState() {
  try {
    const stateToSave = {
      completedTasks: appState.completedTasks,
      notes: appState.notes,
      achievements: appState.achievements,
      currentTab: appState.currentTab
    };
    
    // Since we can't use localStorage, we'll just keep it in memory
    // In a real application, this would persist to localStorage
    console.log('State saved:', stateToSave);
  } catch (error) {
    console.error('Error saving state:', error);
  }
}

function loadState() {
  try {
    // Since we can't use localStorage, we'll start with empty state
    // In a real application, this would load from localStorage
    
    // Restore completed tasks
    Object.keys(appState.completedTasks).forEach(taskId => {
      const checkbox = document.querySelector(`input[type="checkbox"][data-week][data-day][data-task]`);
      if (checkbox) {
        checkbox.checked = true;
        checkbox.closest('.task-item').classList.add('completed');
      }
    });
    
    // Restore notes
    Object.entries(appState.notes).forEach(([noteId, noteText]) => {
      if (noteId === 'general') {
        const generalNotes = document.getElementById('generalNotes');
        if (generalNotes) generalNotes.value = noteText;
      } else {
        const textarea = document.querySelector(`textarea[data-week][data-day]`);
        if (textarea) textarea.value = noteText;
      }
    });
    
    // Restore current tab
    if (appState.currentTab !== 'overview') {
      switchTab(appState.currentTab);
    }
    
  } catch (error) {
    console.error('Error loading state:', error);
  }
}

// Utility functions
function calculateStreakDays() {
  // Calculate consecutive days of completed tasks
  const today = new Date();
  let streak = 0;
  
  // This is a simplified implementation
  // In a real app, you'd check actual completion dates
  const recentCompletions = Object.keys(appState.completedTasks).length;
  if (recentCompletions > 0) {
    streak = Math.min(recentCompletions, 7); // Max 7 day streak for demo
  }
  
  return streak;
}

function getMotivationalMessage() {
  const messages = [
    "🔥 Continue assim! Cada tarefa concluída te aproxima do objetivo!",
    "💪 Você está construindo o futuro da automação!",
    "🚀 Cada linha de código te torna mais poderoso!",
    "⚡ A constância é a chave do sucesso!",
    "🎯 Foco no objetivo: agente de vendas 100% funcional!",
    "🧠 Conhecimento é poder, aplicação é superpoder!",
    "🏆 Transformando aprendizado em resultados reais!"
  ];
  
  return messages[Math.floor(Math.random() * messages.length)];
}

// Export progress functionality
function exportProgress() {
  const totalTasks = document.querySelectorAll('input[type="checkbox"][data-week]').length;
  const completedTasks = Object.keys(appState.completedTasks).length;
  const progressPercent = Math.round((completedTasks / totalTasks) * 100);
  
  const exportData = {
    date: new Date().toLocaleDateString('pt-BR'),
    progress: `${progressPercent}%`,
    completedTasks: completedTasks,
    totalTasks: totalTasks,
    weeklyProgress: {},
    notes: appState.notes,
    achievements: appState.achievements
  };
  
  // Calculate weekly progress
  for (let i = 1; i <= 6; i++) {
    const weekTasks = document.querySelectorAll(`input[data-week="${i}"]`).length;
    const weekCompleted = Object.keys(appState.completedTasks).filter(key => key.startsWith(`${i}-`)).length;
    exportData.weeklyProgress[`semana${i}`] = {
      completed: weekCompleted,
      total: weekTasks,
      percent: weekTasks > 0 ? Math.round((weekCompleted / weekTasks) * 100) : 0
    };
  }
  
  console.log('Progress Export:', exportData);
  return exportData;
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    console.log('🧭 Cronograma IA & Automações carregado com sucesso!');
    console.log('💡 Dica: Marque as tarefas conforme você as completa para acompanhar seu progresso!');
  });
} else {
  console.log('🧭 Cronograma IA & Automações carregado com sucesso!');
  console.log('💡 Dica: Marque as tarefas conforme você as completa para acompanhar seu progresso!');
}

// Global functions for HTML onclick handlers
window.saveNotes = saveNotes;
window.exportProgress = exportProgress;