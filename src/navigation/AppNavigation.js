import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons'; // Importação dos ícones nativos do Expo

// Importação das Telas
import HomeScreen from '../screens/HomeScreen';
import PerfilScreen from '../screens/PerfilScreen';
import QualificacoesScreen from '../screens/QualificacoesScreen';
import ProjetosScreen from '../screens/ProjetosScreen';
import DetalhesProjetoScreen from '../screens/DetalhesProjetoScreen';
import CandidaturasScreen from '../screens/CandidaturasScreen';
import ArtigosScreen from '../screens/ArtigosScreen';
import WebViewScreen from '../screens/WebViewScreen';
import ConfiguracoesScreen from '../screens/ConfiguracoesScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// 1. Menu de Abas Inferiores com Ícones Dinâmicos
function MainTabs() {
  return (
    <Tab.Navigator 
      screenOptions={({ route }) => ({
        headerStyle: { backgroundColor: '#0d0b14' },
        headerTintColor: '#fff',
        tabBarStyle: { 
          backgroundColor: '#0d0b14', 
          borderTopColor: '#221933', 
          height: 75,                
          paddingTop: 8,             
          paddingBottom: 16,         
        },
        tabBarLabelStyle: {
          fontSize: 11,              
          marginTop: 2,
        },
        tabBarActiveTintColor: '#a23bf6', // Roxo vibrante quando selecionado
        tabBarInactiveTintColor: '#b3a9c2', // Lilás apagado quando inativo
        
        // FUNÇÃO QUE DETECTA A ABA E RENDERIZA O ÍCONE CORRETO
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'HomeTab') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Qualificacoes') {
            iconName = focused ? 'code-working' : 'code-working-outline';
          } else if (route.name === 'Projetos') {
            iconName = focused ? 'folder-open' : 'folder-outline';
          } else if (route.name === 'Candidaturas') {
            iconName = focused ? 'briefcase' : 'briefcase-outline';
          } else if (route.name === 'Artigos') {
            iconName = focused ? 'document-text' : 'document-text-outline';
          } else if (route.name === 'Configuracoes') {
            iconName = focused ? 'settings' : 'settings-outline';
          }

          // Retorna o componente de ícone com o tamanho padrão e a cor correta do estado da aba
          return <Ionicons name={iconName} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="HomeTab" component={HomeScreen} options={{ title: 'Início' }} />
      <Tab.Screen name="Qualificacoes" component={QualificacoesScreen} options={{ title: 'Skills' }} />
      <Tab.Screen name="Projetos" component={ProjetosScreen} options={{ title: 'Projetos' }} />
      <Tab.Screen name="Candidaturas" component={CandidaturasScreen} options={{ title: 'Vagas' }} />
      <Tab.Screen name="Artigos" component={ArtigosScreen} options={{ title: 'Artigos' }} />
      <Tab.Screen name="Configuracoes" component={ConfiguracoesScreen} options={{ title: 'Ajustes' }} />
    </Tab.Navigator>
  );
}

// 2. Navegador Principal (Stack)
export default function AppNavigation() {
  return (
    <Stack.Navigator 
      screenOptions={{ 
        headerStyle: { backgroundColor: '#0d0b14' }, 
        headerTintColor: '#fff' 
      }}
    >
      <Stack.Screen name="MainTabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="Perfil" component={PerfilScreen} options={{ title: 'Perfil Completo' }} />
      <Stack.Screen name="DetalhesProjeto" component={DetalhesProjetoScreen} options={{ title: 'Detalhes do Projeto' }} />
      <Stack.Screen name="WebView" component={WebViewScreen} options={{ title: 'Navegador' }} />
    </Stack.Navigator>
  );
}