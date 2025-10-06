# 🧭 StudyFlow - Cronograma de Estudos de IA & Automações

StudyFlow é uma aplicação web interativa projetada para ajudar estudantes a seguir um cronograma de estudos intensivo de 6 semanas, focado em Automações e Inteligência Artificial. A ferramenta permite o acompanhamento detalhado do progresso, anotações granulares por tarefa e um diário de aprendizado para registrar insights e reflexões.

## ✨ Funcionalidades Implementadas

*   **Autenticação de Usuários:** Crie uma conta ou faça login para salvar seu progresso de forma segura na nuvem.
*   **Persistência de Dados com Supabase:** Todo o seu progresso, anotações e conquistas são salvos em sua conta, permitindo o acesso de qualquer dispositivo.
*   **Cronograma Interativo:** Visualize um plano de estudos completo de 6 semanas, detalhado por dias e tarefas específicas.
*   **Acompanhamento de Progresso:** Marque tarefas como concluídas e monitore seu avanço com uma barra de progresso geral, indicadores semanais e um painel de estatísticas detalhado na visão geral.
*   **Anotações por Tarefa:** Adicione notas específicas para cada tarefa através de um modal, com modos de visualização e edição. Um indicador visual mostra quais tarefas já possuem anotações.
*   **Recursos de Aprendizado:** Adicione e gerencie links para artigos, vídeos e documentação relevantes para cada semana de estudo, centralizando todo o seu material.
*   **Diário de Aprendizado:** Mantenha um registro de reflexões gerais em um diário. As anotações podem ser criadas, visualizadas, editadas e excluídas.
*   **Sistema de Repetição Espaçada (SRS):** Marque anotações (de tarefas e gerais) para revisão futura. O aplicativo sugere quando revisar com base em princípios de repetição espaçada, otimizando a retenção do conhecimento.
*   **Sistema de Conquistas:** Receba feedback positivo e "microvitórias" ao completar tarefas, salvar anotações e atingir marcos de quantidade (ex: 10 anotações salvas, 5 dias de estudo completos), gamificando a experiência de aprendizado.

## 🚀 Stack de Tecnologia

Este projeto foi construído utilizando um stack moderno para desenvolvimento web:

*   **Framework:** [React](https://react.dev/) com [TypeScript](https://www.typescriptlang.org/)
*   **Build Tool:** [Vite](https://vitejs.dev/)
*   **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
*   **Componentes de UI:** [shadcn/ui](https://ui.shadcn.com/)
*   **Ícones:** [Lucide React](https://lucide.dev/)
*   **Backend & Banco de Dados:** [Supabase](https://supabase.com/)

## ⚙️ Como Executar Localmente

Para executar este projeto em seu ambiente de desenvolvimento, siga os passos abaixo:

1.  **Clone o repositório:**
    ```bash
    git clone <URL_DO_REPOSITORIO>
    cd study-schedule-app
    ```

2.  **Instale as dependências:**
    ```bash
    npm install
    ```

3.  **Inicie o servidor de desenvolvimento:**
    ```bash
    npm run dev
    ```

4.  Abra seu navegador e acesse `http://localhost:8080`.

**Nota:** Esta aplicação se conecta a um backend [Supabase](https://supabase.com/) para autenticação e armazenamento de dados. As chaves de conexão já estão configuradas no código-fonte.