// src/HomeScreen.tsx

import React, { useState, useEffect } from 'react';
import { FlatList, View, StyleSheet } from 'react-native';
import { ActivityIndicator, Card, Title, Paragraph } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Character } from './types'; 

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

const API_URL = 'https://rickandmortyapi.com/api/character';

const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        const response = await fetch(API_URL);
        const data: { results: Character[] } = await response.json();
        setCharacters(data.results);
      } catch (error) {
        console.error("Erro ao buscar os personagens:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchCharacters();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        {/* ActivityIndicator do Paper */}
        <ActivityIndicator animating={true} color="#4CAF50" size="large" /> 
      </View>
    );
  }

  return (
    <FlatList
      data={characters}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <Card 
          style={styles.card} 
          // Chama a navegação para Details, passando o ID
          onPress={() => navigation.navigate('Details', { characterId: item.id })}
        >
          <Card.Cover source={{ uri: item.image }} />
          <Card.Content>
            <Title>{item.name}</Title>
            <Paragraph>Espécie: {item.species}</Paragraph>
          </Card.Content>
        </Card>
      )}
    />
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  list: {
    padding: 10,
  },
  card: {
    marginVertical: 8,
    elevation: 4,
  },
});

export default HomeScreen;