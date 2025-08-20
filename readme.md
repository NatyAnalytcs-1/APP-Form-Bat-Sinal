

<h1 align="center"><strong>  🦇 Bat-Signal App 🦇 </strong></h1>


<div align="center">
  <img src="./assets/home.png" alt="Prévia da tela inicial" width="200">&nbsp;&nbsp;&nbsp;&nbsp;
  <img src="./assets/form.png" alt="Prévia do formulário" width="200">
</div>


Este é um aplicativo mobile desenvolvido como parte de um desafio de programação, com o objetivo de criar uma interface interativa para um "Bat-Sinal" digital. O app apresenta uma tela inicial para "ativar" o sinal e, ao ser ativado, exibe um formulário de contato.

## 🎯 Objetivo do Projeto

O principal propósito deste aplicativo é servir como um case de estudo e portfólio, demonstrando habilidades em desenvolvimento mobile com React Native e Expo. Ele aborda conceitos fundamentais como:

*   **Componentização:** Criação de componentes reutilizáveis (Botão, Input, Logo).
*   **Estilização:** Separação de estilos para cada componente e tela.
*   **Gerenciamento de Estado:** Controle da visibilidade da interface com o hook `useState`.
*   **Estrutura de Projeto:** Organização de pastas e arquivos de forma limpa e escalável.
*   **Responsividade:** Uso de `KeyboardAvoidingView` para garantir que o teclado não cubra os inputs.

## 🚀 Tecnologias Utilizadas

*   **[React Native](https://reactnative.dev/ ):** Framework para desenvolvimento de aplicativos móveis multiplataforma (iOS e Android) com JavaScript e React.
*   **[Expo](https://expo.dev/ ):** Plataforma e conjunto de ferramentas construídas sobre o React Native para simplificar o desenvolvimento e a implantação de apps.
*   **[TypeScript](https://www.typescriptlang.org/ ):** Superset do JavaScript que adiciona tipagem estática, aumentando a robustez e a manutenibilidade do código.

## 📂 Estrutura de Pastas

O projeto foi organizado seguindo uma estrutura modular para facilitar a manutenção e escalabilidade:

```
BatSignalApp/
├── assets/               # Imagens e fontes (ex: bat-logo.png)
├── src/
│   ├── components/       # Componentes React reutilizáveis
│   │   ├── BatButton/    # Componente de botão
│   │   ├── BatLogo/      # Componente do logo
│   │   └── BatTextInput/ # Componente de campo de texto
│   │
│   ├── screens/          # Telas principais do aplicativo
│   │   └── Home/         # Tela inicial e do formulário
│   │
│   └── services/         # Lógica de negócio (ex: chamadas de API, etc.)
│
├── App.tsx               # Ponto de entrada principal do app
├── package.json          # Dependências e scripts do projeto
└── README.md             # Documentação do projeto
```


## Como Executar o Projeto

1.  **Clone o repositório:**
    ```
    git clone <URL_DO_SEU_REPOSITORIO>
    cd BatSignalApp
    ```

2.  **Instale as dependências:**
    ```
    npm install
    ```

3.  **Inicie o servidor de desenvolvimento:**
    ```
    npx expo start
    ```

4.  **Visualize no seu celular:**
    *   Baixe o aplicativo **Expo Go** na App Store ou Google Play.
    *   Escaneie o QR Code exibido no terminal.

---

🧠 Feito com café ☕ por Naty