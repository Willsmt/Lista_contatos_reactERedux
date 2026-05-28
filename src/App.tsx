import { Provider } from 'react-redux'
import { ThemeProvider } from 'styled-components'

import GlobalStyles from './styles/global'
import Home from './Containers/container/Home'
import store from './store'
import theme from './styles/theme'

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <GlobalStyles />

        {/* Agora a Home é a dona absoluta do conteúdo da tela */}
        <Home />
      </ThemeProvider>
    </Provider>
  )
}

export default App
