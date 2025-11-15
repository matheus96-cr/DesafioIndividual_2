// src/types.ts

// Tipagem da API (Rick and Morty Character)
export interface Character {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  image: string; // URL da imagem
  origin: { name: string; url: string };
  location: { name: string; url: string };
}

// ----------------------------------------------------
// Tipagem para o React Navigation (RootStackParamList)
// Define quais telas existem e quais parâmetros elas aceitam
export type RootStackParamList = {
  Home: undefined; // Não recebe parâmetros
  Details: { characterId: number }; // Recebe o ID do personagem
};