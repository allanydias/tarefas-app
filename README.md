# Tarefas App (Frontend)

App mobile **Tarefas de Estudo** — Atividade Individual 06 (App Fullstack, SENAC).
Feito com React Native + Expo. Consome a API do repositório **tarefas-api**.

## Funcionalidades (CRUD completo)

- **Criar** tarefa (título, disciplina, descrição)
- **Listar** tarefas (puxe para baixo para atualizar)
- **Editar** tarefa e marcar como concluída
- **Excluir** tarefa (com confirmação)

## Como rodar

Pré-requisitos: Node.js 18+, app **Expo Go** no celular (ou um emulador) e a **API rodando** (veja o README do backend).

```bash
git clone <URL-DESTE-REPOSITORIO>
cd tarefas-app
npm install
cp .env.example .env   # no Windows: copy .env.example .env
```

Edite o `.env` com a URL da API:

| Onde está rodando o app | `EXPO_PUBLIC_API_URL` |
|---|---|
| Emulador Android | `http://10.0.2.2:3000` |
| Celular físico (mesmo Wi-Fi do PC) | `http://IP-DO-SEU-PC:3000` |
| API publicada (Render) | `https://seu-app.onrender.com` |

Inicie o projeto:

```bash
npx expo start
```

Escaneie o QR Code com o Expo Go (ou pressione `a` para abrir no emulador Android).

> Se alterar o `.env`, reinicie com `npx expo start -c`.

## Estrutura

```
App.js                      # tela principal e lógica do CRUD
src/services/api.js         # chamadas HTTP à API
src/components/TarefaItem.js
src/components/TarefaForm.js
```

## Backend

Repositório da API: `<URL-DO-REPOSITORIO-DO-BACKEND>`
