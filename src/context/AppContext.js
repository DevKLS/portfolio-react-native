import React, { createContext, useState } from 'react';

export const AppContext = createContext();

export function AppProvider({ children }) {
  // Mantemos o estado do DarkMode como true fixo para combinar com o padrão Deep Purple do app
  const [isDarkMode, setIsDarkMode] = useState(true);
  
  // Atualizado com o seu nome real completo e o seu usuário oficial do GitHub
  const [userProfile, setUserProfile] = useState({
    name: 'Keila Santana Lima',
    role: 'Software Engineering Student',
    githubUser: 'DevKLS' // 🔥 Corrigido para o seu usuário real onde estão os seus repositórios!
  });

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <AppContext.Provider value={{ isDarkMode, toggleTheme, userProfile, setUserProfile }}>
      {children}
    </AppContext.Provider>
  );
}