import { ScheduleData } from "@/types";

export const scheduleData: ScheduleData = {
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
      "objetivo_aprendizado": "Compreender conceitos essenciais — API, Webhook, JSON, Automação e LLM",
      "dias": {
        "segunda": {
            "horario": "21h–00h",
            "tarefas": [
                "21h00–21h50 → Assistir vídeo Módulo 1.1.1 e 1.1.2",
                "21h50–22h10 → Anotar no OneNote: \"O que é uma API e um Webhook?\" + Captura de tela dos exemplos",
                "22h10–22h50 → Pausa curta e leitura complementar (resumo no PDF)",
                "22h50–00h → Desenhar no Excalidraw o primeiro fluxo conceitual: Usuário → n8n → OpenAI → Resposta"
            ]
        },
        "terca": {
            "horario": "21h–00h",
            "tarefas": [
                "21h00–21h40 → Assistir parte final do Módulo 1.1",
                "21h40–22h20 → Aplicar: testar um Webhook simples (n8n local ou VPS)",
                "22h20–23h00 → Print + Anotação: \"Fluxo Hello World funcionando\"",
                "23h00–00h → Diário: \"O que aprendi hoje?\""
            ]
        },
        "quarta": {
            "horario": "21h–00h",
            "tarefas": [
                "21h00–21h40 → Módulo 1.2.1 (LLMs, embeddings, function calling)",
                "21h40–22h30 → OneNote: explicar com tuas palavras o que é um LLM",
                "22h30–00h → Excalidraw: fluxo de agente simples (mensagem → resposta)"
            ]
        },
        "quinta": {
            "horario": "21h–00h",
            "tarefas": [
                "21h00–22h00 → Revisar notas da semana",
                "22h00–23h30 → Assistir exemplos práticos (Módulo 1.2 final)",
                "23h30–00h → Anotar insights e dúvidas abertas"
            ]
        },
        "sexta": {
            "horario": "21h–00h",
            "tarefas": [
                "21h00–22h30 → Revisar e consolidar tudo (OneNote)",
                "22h30–23h30 → Escrever resumo da semana",
                "23h30–00h → Mini desafio: explicar pra ti mesmo em voz alta como funciona uma automação"
            ]
        },
        "sabado": {
            "horario": "14h–18h",
            "tarefas": [
                "Revisão geral: assistir os pontos difíceis",
                "Refazer o fluxo do Excalidraw com mais clareza",
                "Montar mapa mental \"Conexões entre API, Webhook e LLM\""
            ]
        },
        "domingo": {
            "horario": "10h–16h",
            "tarefas": [
                "Revisar anotações + revisar prints",
                "Responder no OneNote: \"O que aprendi essa semana?\" e \"O que ainda não entendi?\"",
                "Esboçar plano da Semana 2"
            ]
        }
      }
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