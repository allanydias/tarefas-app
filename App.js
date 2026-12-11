import React, { useCallback, useEffect, useState } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet, ActivityIndicator,
  Alert, RefreshControl, StatusBar, Platform,
} from 'react-native';
import TarefaItem from './src/components/TarefaItem';
import TarefaForm from './src/components/TarefaForm';
import {
  listarTarefas, criarTarefa, atualizarTarefa, excluirTarefa,
} from './src/services/api';

export default function App() {
  const [tarefas, setTarefas] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [atualizando, setAtualizando] = useState(false);
  const [erro, setErro] = useState('');
  const [formVisivel, setFormVisivel] = useState(false);
  const [editando, setEditando] = useState(null);
  const [salvando, setSalvando] = useState(false);

  const carregar = useCallback(async () => {
    try {
      setErro('');
      setTarefas(await listarTarefas());
    } catch (e) {
      setErro('Não foi possível carregar as tarefas. Verifique se a API está rodando.');
    } finally {
      setCarregando(false);
      setAtualizando(false);
    }
  }, []);

  useEffect(() => {
    carregar();
  }, [carregar]);

  function abrirNova() {
    setEditando(null);
    setFormVisivel(true);
  }

  function abrirEdicao(tarefa) {
    setEditando(tarefa);
    setFormVisivel(true);
  }

  async function salvar(dados) {
    try {
      setSalvando(true);
      if (editando) {
        await atualizarTarefa(editando._id, dados);
      } else {
        await criarTarefa(dados);
      }
      setFormVisivel(false);
      await carregar();
    } catch (e) {
      Alert.alert('Erro', e.message);
    } finally {
      setSalvando(false);
    }
  }

  async function alternarConcluida(tarefa) {
    try {
      await atualizarTarefa(tarefa._id, { concluida: !tarefa.concluida });
      await carregar();
    } catch (e) {
      Alert.alert('Erro', e.message);
    }
  }

  function confirmarExclusao(tarefa) {
    Alert.alert('Excluir tarefa', `Deseja excluir "${tarefa.titulo}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      {
        text: 'Excluir',
        style: 'destructive',
        onPress: async () => {
          try {
            await excluirTarefa(tarefa._id);
            await carregar();
          } catch (e) {
            Alert.alert('Erro', e.message);
          }
        },
      },
    ]);
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#6366f1" />
      <View style={styles.header}>
        <Text style={styles.headerTitulo}>📚 Tarefas de Estudo</Text>
        <Text style={styles.headerSub}>
          {tarefas.filter((t) => t.concluida).length}/{tarefas.length} concluídas
        </Text>
      </View>

      {carregando ? (
        <ActivityIndicator size="large" color="#6366f1" style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={tarefas}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.lista}
          refreshControl={
            <RefreshControl
              refreshing={atualizando}
              onRefresh={() => {
                setAtualizando(true);
                carregar();
              }}
            />
          }
          ListEmptyComponent={
            <Text style={styles.vazio}>{erro || 'Nenhuma tarefa cadastrada ainda.'}</Text>
          }
          renderItem={({ item }) => (
            <TarefaItem
              tarefa={item}
              onToggle={alternarConcluida}
              onEditar={abrirEdicao}
              onExcluir={confirmarExclusao}
            />
          )}
        />
      )}

      <TouchableOpacity style={styles.fab} onPress={abrirNova}>
        <Text style={styles.fabTxt}>＋</Text>
      </TouchableOpacity>

      <TarefaForm
        visible={formVisivel}
        tarefa={editando}
        salvando={salvando}
        onSalvar={salvar}
        onCancelar={() => setFormVisivel(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f3f4f6' },
  header: {
    backgroundColor: '#6366f1',
    paddingTop: (Platform.OS === 'android' ? StatusBar.currentHeight : 50) + 16,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitulo: { color: '#fff', fontSize: 22, fontWeight: '700' },
  headerSub: { color: '#e0e7ff', marginTop: 4 },
  lista: { padding: 16, paddingBottom: 100 },
  vazio: { textAlign: 'center', color: '#6b7280', marginTop: 40, paddingHorizontal: 20 },
  fab: {
    position: 'absolute', right: 20, bottom: 30, width: 58, height: 58,
    borderRadius: 29, backgroundColor: '#6366f1', alignItems: 'center',
    justifyContent: 'center', elevation: 6,
  },
  fabTxt: { color: '#fff', fontSize: 30, marginTop: -2 },
});
