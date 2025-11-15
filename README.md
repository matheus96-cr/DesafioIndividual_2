## 🎯 Objetivos do Desafio

O objetivo principal foi criar um aplicativo mobile que atendesse a três requisitos fundamentais:

1.  **Consumo de API:** Buscar e exibir dados de uma API pública.
2.  **Componentes Visuais:** Utilizar a biblioteca **React Native Paper** para estilização e componentes de UI.
3.  **Navegação:** Implementar a navegação entre diferentes telas (Lista e Detalhes).

### 🛠️ Tecnologias Utilizadas

* **Framework:** React Native
* **Plataforma:** Expo
* **Linguagem:** TypeScript (TSX)
* **Componentes UI:** React Native Paper
* **Navegação:** React Navigation (Stack)

### 🌐 API Consumida

O projeto consome dados da **Rick and Morty API**.

| Endpoint | Propósito |
| :--- | :--- |
| `https://rickandmortyapi.com/api/character` | Lista inicial de personagens. |
| `https://rickandmortyapi.com/api/character/{id}` | Busca de detalhes de um personagem específico. |

---

## ✨ Estrutura e Funcionalidades Implementadas

O projeto foi dividido em quatro arquivos principais dentro da pasta `src/` para manter a organização e a clareza do código:

### 1. `src/types.ts`
* Define interfaces TypeScript para garantir a segurança de tipos (ex: `Character` para a API).
* Define a tipagem para o React Navigation (`RootStackParamList`), mapeando as rotas (`Home`, `Details`) e os parâmetros de navegação (`characterId`).

### 2. `src/HomeScreen.tsx` (Lista)
* Utiliza o hook `useEffect` para realizar a chamada à API no ciclo de vida do componente.
* Exibe um indicador de carregamento (`ActivityIndicator` do Paper) enquanto os dados são buscados.
* Renderiza a lista de personagens utilizando `FlatList` e o componente **`Card`** do React Native Paper.
* Ao clicar em um cartão, utiliza `navigation.navigate('Details', { characterId: item.id })` para transicionar a tela.

### 3. `src/DetailScreen.tsx` (Detalhes)
* Recebe o `characterId` via `route.params` (parâmetro de navegação).
* Faz uma nova requisição à API para buscar os dados completos do personagem específico.
* Exibe as informações detalhadas usando componentes estilizados do React Native Paper.

### 4. `App.tsx` (Configuração)
* Envolve toda a aplicação no **`PaperProvider`** para disponibilizar o tema e os componentes do Paper.
* Configura o **`NavigationContainer`** e o **`Stack.Navigator`** para gerenciar a navegação entre as telas.

---

## ⚙️ Como Rodar o Projeto

### 1\. Pré-requisitos
Certifique-se de ter o Node.js, o npm e o Expo CLI instalados.

### 2\. Setup e Dependências

1.  **Clone o repositório:**
    ```bash
    git clone [Link do seu repositório]
    cd hello-rn
    ```

2.  **Instale as dependências (React Native Paper e Navigation):**
    ```bash
    npm install
    # Garante a compatibilidade com a versão do Expo:
    npx expo install react-native-paper @react-navigation/native @react-navigation/native-stack react-native-screens react-native-safe-area-context
    ```

3.  **Instalação Global para o CodeSpace (Se necessário):**
    *Se você estiver usando o CodeSpace ou um ambiente remoto:*
    ```bash
    npm i -g @expo/ngrok
    ```

### 3\. Execução e Visualização

Para iniciar o servidor de desenvolvimento e visualizar no seu celular:

1.  **Inicie o servidor (com túnel para ambientes remotos):**
    ```bash
    npx expo start --tunnel
    # ou, se for local:
    # npx expo start
    ```

2.  **Visualize no Mobile:**
    * Instale o aplicativo **Expo Go** no seu celular.
    * Use o app para escanear o **QR Code** que aparecer no terminal.

O aplicativo carregará a lista de personagens e a navegação estará ativa.
