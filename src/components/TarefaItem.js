import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TarefaItem({ tarefa, onToggle, onEditar, onExcluir }) {
  return (
    <View style={styles.card}>
      <TouchableOpacity style={styles.check} onPress={() => onToggle(tarefa)}>
        <Text style={styles.checkIcon}>{tarefa.concluida ? '✅' : '⬜'}</Text>
      </TouchableOpacity>

      <View style={styles.info}>
        <Text style={[styles.titulo, tarefa.concluida && styles.concluida]}>{tarefa.titulo}</Text>
        {!!tarefa.disciplina && <Text style={styles.disciplina}>{tarefa.disciplina}</Text>}
        {!!tarefa.descricao && <Text style={styles.descricao}>{tarefa.descricao}</Text>}
      </View>

      <View style={styles.acoes}>
        <TouchableOpacity onPress={() => onEditar(tarefa)}>
          <Text style={styles.acao}>✏️</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => onExcluir(tarefa)}>
          <Text style={styles.acao}>🗑️</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  check: { paddingRight: 10 },
  checkIcon: { fontSize: 22 },
  info: { flex: 1 },
  titulo: { fontSize: 16, fontWeight: '600', color: '#1f2937' },
  concluida: { textDecorationLine: 'line-through', color: '#9ca3af' },
  disciplina: { fontSize: 12, color: '#6366f1', marginTop: 2, fontWeight: '600' },
  descricao: { fontSize: 13, color: '#6b7280', marginTop: 4 },
  acoes: { flexDirection: 'row', gap: 12, marginLeft: 8 },
  acao: { fontSize: 20 },
});
