const BASE_URL = process.env.EXPO_PUBLIC_API_URL || 'http://10.0.2.2:3000';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.erro || 'Erro ao comunicar com o servidor');
  return data;
}

export const listarTarefas = () => request('/tarefas');

export const criarTarefa = (tarefa) =>
  request('/tarefas', { method: 'POST', body: JSON.stringify(tarefa) });

export const atualizarTarefa = (id, tarefa) =>
  request(`/tarefas/${id}`, { method: 'PUT', body: JSON.stringify(tarefa) });

export const excluirTarefa = (id) => request(`/tarefas/${id}`, { method: 'DELETE' });
