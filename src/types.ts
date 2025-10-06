export interface Day {
  horario: string;
  tarefas: string[];
}

export interface Week {
  numero: number;
  titulo: string;
  meta: string;
  modulos: string[];
  objetivo_aprendizado?: string;
  dias: {
    [key: string]: Day;
  };
}

export interface ScheduleData {
  objetivo_geral: string;
  rotina_semanal: {
    [key: string]: string;
  };
  regras_de_ouro: string[];
  semanas: Week[];
}

export interface CompletedTasks {
  [taskId: string]: boolean;
}

export interface Notes {
  [noteId: string]: string;
}

export interface GeneralNote {
  id: string;
  content: string;
  createdAt: string;
}

export interface Achievement {
  icon: string;
  text: string;
  timestamp?: number;
}