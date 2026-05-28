import 'styled-components'

declare module 'styled-components' {
  export interface DefaultTheme {
    colors: {
      ink: string
      paper: string
      cream: string
      accent: string
      accent2: string
      muted: string
      border: string
      white: string
    }

    shadows: {
      sm: string
      lg: string
    }
  }
}
