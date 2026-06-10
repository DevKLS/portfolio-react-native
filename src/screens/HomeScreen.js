import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 
import { LinearGradient } from 'expo-linear-gradient'; 

export default function HomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      
      <LinearGradient
        colors={['#a23bf6', '#d946ef', '#6366f1']} 
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.avatarGradient}
      >
        <Image 
          source={require('../../assets/meu avatar.png')} 
          style={styles.avatar} 
        />
      </LinearGradient>

      <Text style={styles.titulo}>Keila Lima</Text>
      <Text style={styles.subtitulo}>Estudante de Engenharia de Software</Text>

      
      <TouchableOpacity 
        style={styles.botaoPrincipal}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('WebView', { url: 'https://github.com/DevKLS' })}
      >
        <Ionicons name="logo-github" size={20} color="#fff" style={styles.iconeBotao} />
        <Text style={styles.textoBotao}>Acessar Meu GitHub</Text>
      </TouchableOpacity>

      
      <TouchableOpacity 
        style={styles.botaoSecundario}
        activeOpacity={0.8}
        onPress={() => navigation.navigate('Perfil')} 
      >
        <Ionicons name="person-outline" size={20} color="#a23bf6" style={styles.iconeBotao} />
        <Text style={styles.textoBotaoSecundario}>Ver Perfil Completo</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0d0b14',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  avatarGradient: {
    width: 146,
    height: 146,
    borderRadius: 73, 
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    elevation: 8, 
    shadowColor: '#a23bf6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 6,
  },
  avatar: {
    width: 140,
    height: 140,
    borderRadius: 70, 
    backgroundColor: '#0d0b14', 
  },
  titulo: {
    fontSize: 28,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 4,
  },
  subtitulo: {
    fontSize: 16,
    color: '#b3a9c2', 
    marginBottom: 35,
  },
  botaoPrincipal: {
    backgroundColor: '#a23bf6', 
    flexDirection: 'row',       
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,           
    width: '85%', 
    marginBottom: 12,
    elevation: 4, 
    shadowColor: '#a23bf6', 
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  botaoSecundario: {
    backgroundColor: 'transparent', 
    flexDirection: 'row',       
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 12,           
    width: '85%',
    borderWidth: 2,
    borderColor: '#a23bf6', 
  },
  iconeBotao: {
    marginRight: 10,            
  },
  textoBotao: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  textoBotaoSecundario: {
    color: '#a23bf6', 
    fontWeight: 'bold',
    fontSize: 16,
  },
});