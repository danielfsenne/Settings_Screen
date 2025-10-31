⚙️ Vue Settings Panel

Painel de configurações moderno desenvolvido com Vue 3, Vite, Tailwind CSS e PrimeVue.
Inclui alternância de tema (claro/escuro), modal de confirmação com DynamicDialog, e integração com TanStack Query para simular requisições.

 Tecnologias Utilizadas

Vue 3 – Framework principal

Vue Router – Gerenciamento de rotas

PrimeVue – Biblioteca de componentes UI

PrimeIcons – Ícones utilizados pelo PrimeVue

Tailwind CSS v3 – Estilização utilitária

TanStack Vue Query – Requisições e cache de dados

Vite – Empacotador e servidor de desenvolvimento

Storybook – Documentação e visualização de componentes

TypeScript – Tipagem opcional

📦 Dependências
Dependências de Produção

Usadas em tempo de execução da aplicação:

 npm install vue vue-router @tanstack/vue-query
 npm install primevue@3.45.0 primeicons


Descrição:

Pacote	Função
vue	Framework principal
vue-router	Sistema de rotas
primevue	Componentes UI
primeicons	Ícones do PrimeVue (pi pi-sun, pi pi-sign-out, etc.)
@tanstack/vue-query	Requisições e cache de dados (React Query para Vue)
Dependências de Desenvolvimento

Usadas durante o build, desenvolvimento e documentação:

npm install -D typescript vite @vitejs/plugin-vue tailwindcss@3 postcss autoprefixer storybook @storybook/vue3-vite


Descrição:

Pacote	Função
vite	Servidor de desenvolvimento e empacotador rápido
@vitejs/plugin-vue	Integração entre Vue e Vite
typescript	Suporte a tipagem
tailwindcss@3	Framework CSS utilitário
postcss e autoprefixer	Processamento e compatibilidade de estilos
storybook e @storybook/vue3-vite	Criação de documentação visual para componentes
 Como Executar o Projeto
 Clonar o repositório
git clone https://github.com/usuario/vue-settings.git
cd vue-settings

 Instalar as dependências
npm install

 Executar o servidor de desenvolvimento
npm run dev


Após iniciar, o terminal mostrará algo como:

VITE v5.x  ready in 800 ms

➜  Local:   http://localhost:5173/


Abra o link no navegador:
 http://localhost:5173

 Build de Produção

Para gerar a versão otimizada:

npm run build


Para testar o build localmente:

npm run preview

 Funcionalidades Principais

Alternância de tema claro/escuro (ThemeToggle)

Painel de configurações com navegação lateral

Modal de confirmação de logout com DynamicDialog

Integração com TanStack Query (requisição simulada)

Estilização responsiva com TailwindCSS

Documentação de componentes no Storybook

 Scripts Disponíveis
Comando	Descrição
npm run dev	Inicia o servidor de desenvolvimento
npm run build	Cria o build de produção
npm run preview	Pré-visualiza o build localmente
npm run storybook	Inicia o Storybook
npm run build-storybook	Gera o Storybook estático

Desenvolvido por Daniel Senne
