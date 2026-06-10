import React from 'react';
import { StyleSheet, Text, View, FlatList } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 

const SKILLS = [
  { id: '1', name: 'React Native & ReactJS (Front-end)', level: 'Intermediário' },
  { id: '2', name: 'Lógica de Programação & JavaScript', level: 'Intermediário' },
  { id: '3', name: 'SQL & Modelagem de Dados', level: 'Intermediário' },
  { id: '4', name: 'DevOps (Git, GitHub & Docker)', level: 'Básico' },
  { id: '5', name: 'UI/UX Design & Branding (Canva)', level: 'Intermediário' },
  { id: '6', name: 'JavaScript & TypeScript (Luiz Otávio / Udemy)', level: 'Em Andamento' },
  { id: '7', name: 'SQL & Banco de Dados Completo (Felipe Mafra)', level: 'Em Andamento' },
];
export default function QualificacoesScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Minhas Qualificações</Text>
      
      <FlatList
        data={SKILLS}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
           
            <View style={styles.skillHeader}>
              <Ionicons name="checkmark-circle-outline" size={20} color="#a23bf6" style={styles.icon} />
              <Text style={styles.skillName}>{item.name}</Text>
            </View>
            
            
            <View style={styles.badge}>
              <Text style={styles.skillLevel}>{item.level}</Text>
            </View>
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
    marginBottom: 20 
  },
  card: { 
    backgroundColor: '#1c162e', 
    padding: 16, 
    borderRadius: 12, 
    marginBottom: 12, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#251d3a',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  skillHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    paddingRight: 10,
  },
  icon: {
    marginRight: 10,
  },
  skillName: { 
    color: '#ffffff', 
    fontSize: 16, 
    fontWeight: '600' 
  },
  badge: {
    backgroundColor: '#251d3a',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  skillLevel: { 
    color: '#b3a9c2', 
    fontSize: 13,
    fontWeight: 'bold'
  }
});