import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons'; 

export default function PerfilScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Sobre Mim</Text>
      
      <Text style={styles.bio}>
        Meu nome é Keila Santana Lima, tenho 22 anos e nasci em Itabuna, uma cidade do interior do sul da Bahia. Meu interesse por tecnologia começou bem cedo, movido pela curiosidade genuína de entender como os sistemas, aplicativos e códigos funcionavam por trás das telas. Hoje, transformo essa curiosidade em profissão como estudante de Engenharia de Software no Instituto Infnet. Atualmente, me encanto tanto pela criação de interfaces no Front-end quanto pela lógica estrutural do Back-end, e embora ainda esteja decidindo em qual área focar, sigo explorando o melhor dos dois mundos — quem sabe me tornando uma desenvolvedora Full Stack.
      </Text>

      
      <View style={styles.infoBox}>
        <View style={styles.boxHeader}>
          <Ionicons name="school-outline" size={18} color="#a23bf6" />
          <Text style={styles.infoTitle}>Educação:</Text>
        </View>
        <Text style={styles.infoText}>Graduação em Engenharia de Software</Text>
        <Text style={styles.infoSubText}>Instituto Infnet (3º Semestre)</Text>
      </View>

      
      <View style={styles.infoBox}>
        <View style={styles.boxHeader}>
          <Ionicons name="location-outline" size={18} color="#a23bf6" />
          <Text style={styles.infoTitle}>Localização:</Text>
        </View>
        <Text style={styles.infoText}>São Paulo - SP, Brasil</Text>
      </View>

      
      <View style={styles.infoBox}>
        <View style={styles.boxHeader}>
          <Ionicons name="rocket-outline" size={18} color="#a23bf6" />
          <Text style={styles.infoTitle}>Foco de Carreira:</Text>
        </View>
        <Text style={styles.infoText}>Desenvolvimento Mobile & Front-end</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#0d0b14' 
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
    marginBottom: 15 
  },
  bio: { 
    fontSize: 16, 
    color: '#ffffff', 
    lineHeight: 24, 
    marginBottom: 25 
  },
  infoBox: { 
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
  boxHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6
  },
  infoTitle: { 
    color: '#a23bf6', 
    fontWeight: 'bold', 
    fontSize: 14,
    marginLeft: 6
  },
  infoText: { 
    color: '#ffffff', 
    fontSize: 15, 
    fontWeight: '600'
  },
  infoSubText: {
    color: '#b3a9c2', 
    fontSize: 13,
    marginTop: 2
  }
});