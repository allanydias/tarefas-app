import React, { useEffect, useState } from 'react';
import {
  Modal, View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, ActivityIndicator,
} from 'react-native';

export default function TarefaForm({ visible, tarefa, salvando, onSalvar, onCancelar }) {
  const [titulo, setTitulo] = useState('');
  const [disciplina, setDisciplina] = useState('');
  const [descricao, setDescricao] = useState('');
  const [erro, setErro] = useState('');

  // Preenche o formulário ao editar; limpa ao criar
  useEffect(() => {
    if (visible) {
      setTitulo(tarefa?.titulo || '');
      setDisciplina(tarefa?.disciplina || '');
      setDescricao(tarefa?.descricao || '');
      setErro('');
    }
  }, [visible, tarefa]);

  function enviar() {
    if (!titulo.trim()) {
      setErro('Informe o título da tarefa.');
      return;
    }
    onSalvar({ titulo: titulo.trim(), disciplina: disciplina.trim(), descricao: descricao.trim() });
  }

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onCancelar}>
      <KeyboardAvoidingView
        style={styles.overlay}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.sheet}>
          <Text style={styles.titulo}>{tarefa ? 'Editar tarefa' : 'Nova tarefa'}</Text>

          <TextInput style={styles.input} placeholder="Título *" value={titulo} onChangeText={setTitulo} />
          <TextInput style={styles.input} placeholder="Disciplina" value={disciplina} onChangeText={setDisciplina} />
          <TextInput
            style={[styles.input, styles.multiline]}
            placeholder="Descrição"
            value={descricao}
            onChangeText={setDescricao}
            multiline
          />
          {!!erro && <Text style={styles.erro}>{erro}</Text>}

          <View style={styles.botoes}>
            <TouchableOpacity style={[styles.botao, styles.cancelar]} onPress={onCancelar} disabled={salvando}>
              <Text style={styles.cancelarTxt}>Cancelar</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.botao, styles.salvar]} onPress={enviar} disabled={salvando}>
              {salvando ? <ActivityIndicator color="#fff" /> : <Text style={styles.salvarTxt}>Salvar</Text>}
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.4)' },
  sheet: { backgroundColor: '#fff', padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20 },
  titulo: { fontSize: 20, fontWeight: '700', marginBottom: 16, color: '#1f2937' },
  input: {
    borderWidth: 1, borderColor: '#d1d5db', borderRadius: 10,
    padding: 12, marginBottom: 12, fontSize: 15,
  },
  multiline: { minHeight: 80, textAlignVertical: 'top' },
  erro: { color: '#dc2626', marginBottom: 8 },
  botoes: { flexDirection: 'row', gap: 10, marginTop: 4 },
  botao: { flex: 1, padding: 14, borderRadius: 10, alignItems: 'center' },
  cancelar: { backgroundColor: '#e5e7eb' },
  cancelarTxt: { color: '#374151', fontWeight: '600' },
  salvar: { backgroundColor: '#6366f1' },
  salvarTxt: { color: '#fff', fontWeight: '700' },
});
