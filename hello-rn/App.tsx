// App.tsx
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Provider as PaperProvider, DefaultTheme } from 'react-native-paper';

// IMPORTAÇÕES DA PASTA SRC
// Esses arquivos devem estar dentro da pasta 'src'
import HomeScreen from './src/HomeScreen';
import DetailScreen from './src/DetailScreen';
import { RootStackParamList } from './src/types'; 

// Cria o Stack Navigator com a tipagem
const Stack = createNativeStackNavigator<RootStackParamList>();

// Tema do React Native Paper (opcional, mas bom para customização)
const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: '#4CAF50', // Cor primária (verde)
    accent: '#00B0C8', // Cor de destaque (azul/ciano)
  },
};

const App: React.FC = () => {
  return (
    // 1. Envolve o app com o PaperProvider (para usar componentes do Paper)
    <PaperProvider theme={theme}>
      {/* 2. Envolve o app com o NavigationContainer (para navegação) */}
      <NavigationContainer>
        {/* 3. Configura as rotas */}
        <Stack.Navigator initialRouteName="Home">
          <Stack.Screen 
            name="Home" 
            component={HomeScreen} 
            options={{ title: 'Personagens' }} 
          />
          <Stack.Screen 
            name="Details" 
            component={DetailScreen} 
            options={({ route }) => ({ 
                title: `Detalhes do #${route.params.characterId}` 
            })}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
};

export default App;