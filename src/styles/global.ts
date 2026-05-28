import { createGlobalStyle } from 'styled-components'

const GlobalStyles = createGlobalStyle`
  *,
  *::before,
  *::after {
    box-sizing: border-box;

    margin: 0;
    padding: 0;
  }

  body {
    font-family: 'DM Sans', sans-serif;

    background: ${({ theme }) => theme.colors.paper};

    color: ${({ theme }) => theme.colors.ink};

    min-height: 100vh;

    -webkit-font-smoothing: antialiased;
  }

  #root {
    min-height: 100vh;
  }

  button,
  input,
  textarea {
    font-family: inherit;
  }

  button {
    cursor: pointer;

    border: none;

    background: transparent;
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
  }

  /* Scrollbar */

  ::-webkit-scrollbar {
    width: 6px;
  }

  ::-webkit-scrollbar-track {
    background: ${({ theme }) => theme.colors.cream};
  }

  ::-webkit-scrollbar-thumb {
    background: ${({ theme }) => theme.colors.border};

    border-radius: 3px;
  }

  * {
    transition:
      background 0.15s,
      border-color 0.15s,
      color 0.15s,
      box-shadow 0.15s,
      opacity 0.15s,
      transform 0.15s;
  }
`

export default GlobalStyles
