import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';

export default function ArtigosScreen({ navigation }) {
  const [artigos, setArtigos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    
    fetch('https://dev.to/api/articles?tag=reactnative&per_page=5')
      .then(res => res.json())
      .then(data => {
        setArtigos(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#a23bf6" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Artigos Recomendados</Text>
      
      <FlatList
        data={artigos}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false} 
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card}
            activeOpacity={0.7} 
            onPress={() => navigation.navigate('WebView', { url: item.url })}
          >
            <Text style={styles.artigoTitle}>{item.title}</Text>
            <Text style={styles.artigoDesc} numberOfLines={2}>{item.description}</Text>
            <Text style={styles.readMore}>Ler Artigo Completo →</Text>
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
    padding: 16, 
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
  artigoTitle: { 
    color: '#ffffff', 
    fontSize: 16, 
    fontWeight: 'bold',
    lineHeight: 22
  },
  artigoDesc: { 
    color: '#b3a9c2', 
    fontSize: 13, 
    marginVertical: 8,
    lineHeight: 18
  },
  readMore: { 
    color: '#a23bf6', 
    fontSize: 13, 
    fontWeight: 'bold', 
    textAlign: 'right',
    marginTop: 4
  }
});