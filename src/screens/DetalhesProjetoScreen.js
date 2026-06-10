import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 

export default function DetalhesProjetoScreen({ route, navigation }) {
  const { repo } = route.params;

  return (
    <View style={styles.container}>
      
      <Text style={styles.title}>{repo.name}</Text>
      
     
      <View style={styles.languageContainer}>
        <Ionicons name="code-slash" size={18} color="#a23bf6" style={{ marginRight: 6 }} />
        <Text style={styles.language}>Linguagem: {repo.language || 'Não identificada'}</Text>
      </View>

      
      <Text style={styles.desc}>{repo.description || 'Sem descrição cadastrada neste repositório.'}</Text>
      
  
      <View style={styles.statsContainer}>
        <View style={styles.statItem}>
          <Ionicons name="star" size={18} color="#a23bf6" style={{ marginRight: 6 }} />
          <Text style={styles.statText}>Stars: {repo.stargazers_count}</Text>
        </View>
        <View style={styles.statItem}>
          <Ionicons name="git-branch" size={18} color="#a23bf6" style={{ marginRight: 6 }} />
          <Text style={styles.statText}>Forks: {repo.forks_count}</Text>
        </View>
      </View>

      
      <TouchableOpacity 
        style={styles.btnLink} 
        activeOpacity={0.8}
        onPress={() => navigation.navigate('WebView', { url: repo.html_url })}
      >
        <Ionicons name="logo-github" size={20} color="#fff" style={{ marginRight: 8 }} />
        <Text style={styles.btnText}>Ver Código no GitHub</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#0d0b14', 
    padding: 20,
    paddingTop: 30
  },
  title: { 
    fontSize: 26, 
    fontWeight: 'bold', 
    color: '#ffffff', 
    marginBottom: 10 
  },
  languageContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25
  },
  language: { 
    color: '#b3a9c2', 
    fontSize: 16, 
    fontWeight: '600' 
  },
  desc: { 
    color: '#ffffff', 
    fontSize: 16, 
    lineHeight: 24, 
    marginBottom: 30 
  },
  statsContainer: { 
    flexDirection: 'row', 
    justifyContent: 'space-around',
    marginBottom: 40, 
    backgroundColor: '#1c162e', 
    padding: 16, 
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#251d3a'
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center'
  },
  statText: { 
    color: '#ffffff', 
    fontSize: 15, 
    fontWeight: 'bold' 
  },
  btnLink: { 
    backgroundColor: '#a23bf6', 
    padding: 16, 
    borderRadius: 8, 
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
    shadowColor: '#a23bf6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  btnText: { 
    color: '#ffffff', 
    fontSize: 16, 
    fontWeight: 'bold' 
  }
});