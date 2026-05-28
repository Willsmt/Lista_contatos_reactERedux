import { createGlobalStyle } from 'styled-components'

const GlobalStyles = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  html {
    scroll-behavior: smooth;
    /* Garante consistência de renderização de fontes entre navegadores */
    text-size-adjust: 100%;
    -webkit-text-size-adjust: 100%;
  }

  body {
    font-family: 'DM Sans', sans-serif;
    background: ${({ theme }) => theme.colors.paper};
    color: ${({ theme }) => theme.colors.ink};
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;

    /* Transição leve de background e cor herdada do original */
    transition: background 0.15s, color 0.15s;
  }

  #root {
    min-height: 100vh;
  }

  /* Reset refinado para inputs e elementos de texto */
  button,
  input,
  textarea,
  select {
    font-family: inherit;
    color: inherit;
    background: transparent;
    border: none;
  }

  button {
    cursor: pointer;
    /* Impede que cliques rápidos gerem uma seleção azul esquisita no botão */
    user-select: none;
    -webkit-user-select: none;
  }

  input:focus,
  button:focus,
  textarea:focus {
    outline: none;
  }

  ul,
  ol {
    list-style: none;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  img {
    max-width: 100%;
    display: block;
    height: auto;
  }

  /* Customização do destaque de seleção de texto (idêntico ao original) */
  ::-selection {
    background: ${({ theme }) => theme.colors.accent};
    color: #ffffff;
  }

  /* Scrollbar Customizada */
  ::-webkit-scrollbar {
    width: 6px;
    height: 6px; /* Para scrollbars horizontais, caso ocorram em tabelas/listas */
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.cream};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.border};
    border-radius: 3px;

    &:hover {
      background: ${({ theme }) =>
        theme.colors.muted}; /* Escurece sutilmente ao passar o mouse */
    }
  }
`

export default GlobalStyles
