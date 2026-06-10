import React, { useContext } from 'react';
import { StyleSheet, Text, View, Switch, TextInput, ScrollView } from 'react-native';
import { AppContext } from '../context/AppContext';
import { Ionicons } from '@expo/vector-icons'; 

export default function ConfiguracoesScreen() {
  const { userProfile, setUserProfile } = useContext(AppContext);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Configurações</Text>
      
      <View style={styles.row}>
        <View style={styles.settingLabelContainer}>
          <Ionicons name="moon-outline" size={20} color="#b3a9c2" style={{ marginRight: 10 }} />
          <Text style={styles.label}>Tema Escuro Permanente</Text>
        </View>
        <Switch 
          value={true} 
          trackColor={{ false: '#251d3a', true: '#a23bf6' }}
          thumbColor={'#ffffff'}
          disabled={true} 
        />
      </View>

      <View style={styles.profileSection}>
        <Text style={styles.sectionTitle}>Editar Dados do App</Text>
        
        <Text style={styles.inputLabel}>Nome Profissional:</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={18} color="#b3a9c2" style={styles.inputIcon} />
          <TextInput 
            style={styles.input}
            placeholderTextColor="#6b5e84"
            value={userProfile.name}
            onChangeText={(txt) => setUserProfile({ ...userProfile, name: txt })}
          />
        </View>

        <Text style={styles.inputLabel}>Usuário do GitHub:</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="logo-github" size={18} color="#b3a9c2" style={styles.inputIcon} />
          <TextInput 
            style={styles.input}
            placeholderTextColor="#6b5e84"
            autoCapitalize="none" 
            autoCorrect={false}
            value={userProfile.githubUser}
            onChangeText={(txt) => setUserProfile({ ...userProfile, githubUser: txt })}
          />
        </View>
      </View>

      <Text style={styles.footerText}>Versão do App: 1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#0d0b14', 
  },
  content: {
    paddingHorizontal: 20, 
    paddingTop: 25,
    paddingBottom: 40
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#ffffff', 
    marginBottom: 20 
  },
  row: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center', 
    paddingVertical: 18, 
    borderBottomWidth: 1, 
    borderBottomColor: '#251d3a' 
  },
  settingLabelContainer: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  label: { 
    fontSize: 16, 
    fontWeight: '500',
    color: '#ffffff'
  },
  profileSection: { 
    marginTop: 25 
  },
  sectionTitle: { 
    fontSize: 16, 
    fontWeight: 'bold', 
    marginBottom: 15,
    color: '#a23bf6' 
  },
  inputLabel: {
    color: '#b3a9c2', 
    marginBottom: 8, 
    marginTop: 14,
    fontSize: 14,
    fontWeight: '500'
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1c162e',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#251d3a',
    paddingHorizontal: 14,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: { 
    flex: 1,
    color: '#ffffff',
    paddingVertical: 14,
    fontSize: 15,
  },
  footerText: {
    color: '#443766',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 40,
    fontWeight: '500'
  }
});