import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 

export default function ProjetosScreen({ navigation }) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    fetch('https://api.github.com/users/DevKLS/repos?sort=updated')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) {
          setRepos(data.slice(0, 8)); 
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Tela de Carregamento padronizada
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#a23bf6" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Meus Projetos no GitHub</Text>
      
      <FlatList
        data={repos}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            activeOpacity={0.7}
            onPress={() => navigation.navigate('DetalhesProjeto', { repo: item })}
          >
            <View style={styles.cardHeader}>
              <Text style={styles.repoName}>{item.name}</Text>
              {item.stargazers_count > 0 && (
                <View style={styles.starsContainer}>
                  <Ionicons name="star" size={14} color="#a23bf6" />
                  <Text style={styles.starsText}>{item.stargazers_count}</Text>
                </View>
              )}
            </View>

            <Text style={styles.repoDesc} numberOfLines={2}>
              {item.description || 'Sem descrição cadastrada no repositório.'}
            </Text>
            
            <View style={styles.cardFooter}>
              <View style={styles.badge}>
                <Ionicons name="code-slash" size={12} color="#a23bf6" style={{ marginRight: 4 }} />
                <Text style={styles.badgeText}>{item.language || 'Geral'}</Text>
              </View>
              <Text style={styles.verMais}>Detalhes →</Text>
            </View>
          </TouchableOpacity>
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
  center: { 
    flex: 1, 
    backgroundColor: '#0d0b14', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  title: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#ffffff', 
    marginBottom: 20 
  },
  card: { 
    backgroundColor: '#1c162e', 
    borderRadius: 12, 
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#251d3a',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  repoName: { 
    color: '#a23bf6', 
    fontSize: 18, 
    fontWeight: 'bold',
    flex: 1,
  },
  starsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#251d3a',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
  starsText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 3,
  },
  repoDesc: { 
    color: '#b3a9c2', 
    marginVertical: 10,
    lineHeight: 18
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  badge: { 
    backgroundColor: '#251d3a', 
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10, 
    paddingVertical: 5, 
    borderRadius: 6,
  },
  badgeText: {
    color: '#b3a9c2',
    fontSize: 12, 
    fontWeight: 'bold'
  },
  verMais: {
    color: '#a23bf6',
    fontSize: 13,
    fontWeight: 'bold',
  }
});