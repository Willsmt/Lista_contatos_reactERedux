import { useSelector } from 'react-redux'

import Home from './Containers/container/Home'
import { RootReducer } from './store'
import GlobalStyles from './styles/global'

function App() {
  // Pegamos a array de contatos correta de dentro de '.items'
  const contacts = useSelector((state: RootReducer) => state.contacts.items)

  return (
    <>
      {/* Injeta os estilos globais e resets do CSS */}
      <GlobalStyles />

      {/* Renderiza a tela principal com a busca, lista e modais */}
      <Home />

      {/* Rodapé dinâmico usando o comprimento da array do Redux */}
      <div style={{ textAlign: 'center', padding: '16px', color: '#8a8478' }}>
        Total de contatos na agenda:{' '}
        <strong>{contacts ? contacts.length : 0}</strong>
      </div>
    </>
  )
}

export default App
