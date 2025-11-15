// src/DetailScreen.tsx

import React, { useState, useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import { ActivityIndicator, Text, Card, Title, Paragraph } from 'react-native-paper';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList, Character } from './types';

type DetailScreenProps = NativeStackScreenProps<RootStackParamList, 'Details'>;

const DetailScreen: React.FC<DetailScreenProps> = ({ route }) => {
  const { characterId } = route.params; 
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchCharacterDetails = async () => {
      try {
        const response = await fetch(`https://rickandmortyapi.com/api/character/${characterId}`);
        const data: Character = await response.json();
        setCharacter(data);
      } catch (error) {
        console.error(`Erro ao buscar detalhes do personagem ${characterId}:`, error);
      } finally {
        setLoading(false);
      }
    };
    fetchCharacterDetails();
  }, [characterId]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator animating={true} color="#4CAF50" size="large" />
      </View>
    );
  }

  if (!character) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Personagem não encontrado.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Card style={styles.detailCard}>
        <Card.Cover source={{ uri: character.image }} />
        <Card.Content>
          <Title style={styles.name}>{character.name}</Title>
          <Paragraph>
            <Text style={styles.label}>Status:</Text> {character.status}
          </Paragraph>
          <Paragraph>
            <Text style={styles.label}>Espécie:</Text> {character.species}
          </Paragraph>
          <Paragraph>
            <Text style={styles.label}>Origem:</Text> {character.origin.name}
          </Paragraph>
          <Paragraph>
            <Text style={styles.label}>Última Localização:</Text> {character.location.name}
          </Paragraph>
        </Card.Content>
      </Card>
    </View>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
  },
  container: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f5f5f5',
  },
  detailCard: {
    elevation: 8,
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  label: {
    fontWeight: 'bold',
    color: '#333',
  },
});

export default DetailScreen;