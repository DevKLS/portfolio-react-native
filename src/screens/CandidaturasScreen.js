import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Ionicons } from '@expo/vector-icons'; 

const VAGAS_INICIAIS = [
  { id: '1', vaga: 'Estágio em Desenvolvimento Front-end', empresa: 'TechInova Solutions', status: 'Candidatado' },
  { id: '2', vaga: 'Desenvolvedora Mobile Júnior (React Native)', empresa: 'AppForge Studio', status: 'Pendente' },
  { id: '3', vaga: 'Estágio em Engenharia de Software', empresa: 'CloudSphere Brasil', status: 'Em Processo' }
];

export default function CandidaturasScreen() {
  const [candidaturas, setCandidaturas] = useState([]);

  useEffect(() => {
    carregarCandidaturas();
  }, []);

  const carregarCandidaturas = async () => {
    try {
      const salvas = await AsyncStorage.getItem('@candidaturas');
      if (salvas !== null) {
        setCandidaturas(JSON.parse(salvas));
      } else {
        await AsyncStorage.setItem('@candidaturas', JSON.stringify(VAGAS_INICIAIS));
        setCandidaturas(VAGAS_INICIAIS);
      }
    } catch (e) {
      Alert.alert('Erro', 'Não foi possível carregar o histórico de dados.');
    }
  };

  const atualizarStatus = async (id) => {
    const novasCandidaturas = candidaturas.map(item => {
      if (item.id === id) {
        const nextStatus = item.status === 'Pendente' ? 'Candidatado' : item.status === 'Candidatado' ? 'Em Processo' : 'Pendente';
        return { ...item, status: nextStatus };
      }
      return item;
    });
    setCandidaturas(novasCandidaturas);
    await AsyncStorage.setItem('@candidaturas', JSON.stringify(novasCandidaturas));
  };

  
  const getStatusColor = (status) => {
    switch (status) {
      case 'Pendente': return '#eab308';    
      case 'Candidatado': return '#a23bf6'; 
      case 'Em Processo': return '#22c55e'; 
      default: return '#b3a9c2';
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Candidaturas</Text>
      
      <FlatList
        data={candidaturas}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }} 
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Ionicons name="briefcase-outline" size={64} color="#b3a9c2" style={styles.emptyIcon} />
            <Text style={styles.emptyTextTitle}>Nenhuma candidatura ainda</Text>
            <Text style={styles.emptyTextSub}>
              Quando houver inscrições ativas em vagas de tecnologia aparecerão listadas aqui.
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.infoContainer}>
              <Text style={styles.vagaText}>{item.vaga}</Text>
              <Text style={styles.empresaText}>{item.empresa}</Text>
              
            
              <View style={styles.statusRow}>
                <Text style={styles.statusText}>Status: </Text>
                <View style={[styles.badge, { backgroundColor: getStatusColor(item.status) + '15', borderColor: getStatusColor(item.status) }]}>
                  <Text style={[styles.statusHighlight, { color: getStatusColor(item.status) }]}>{item.status}</Text>
                </View>
              </View>
            </View>

            <TouchableOpacity style={styles.btnAlterar} activeOpacity={0.7} onPress={() => atualizarStatus(item.id)}>
              <Ionicons name="refresh-outline" size={14} color="#fff" style={{ marginRight: 4 }} />
              <Text style={styles.btnText}>Alterar</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#0d0b14', 
    paddingHorizontal: 20, 
    paddingTop: 25 
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#ffffff', 
    marginBottom: 25 
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 60,
  },
  emptyIcon: {
    marginBottom: 16,
    opacity: 0.6,
  },
  emptyTextTitle: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  emptyTextSub: {
    color: '#b3a9c2',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 30,
  },
  card: { 
    backgroundColor: '#1c162e', 
    padding: 16, 
    borderRadius: 12, 
    marginBottom: 14, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#251d3a',
    elevation: 3,
  },
  infoContainer: {
    flex: 1,
    paddingRight: 10,
  },
  vagaText: { 
    color: '#ffffff', 
    fontSize: 16, 
    fontWeight: 'bold' 
  },
  empresaText: { 
    color: '#b3a9c2', 
    fontSize: 14, 
    marginTop: 4 
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10
  },
  statusText: { 
    color: '#b3a9c2', 
    fontSize: 12 
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
    borderWidth: 1,
  },
  statusHighlight: { 
    fontSize: 11,
    fontWeight: 'bold' 
  },
  btnAlterar: { 
    backgroundColor: '#a23bf6', 
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8, 
    paddingHorizontal: 12, 
    borderRadius: 8 
  },
  btnText: { 
    color: '#ffffff', 
    fontSize: 12, 
    fontWeight: '600' 
  }
});