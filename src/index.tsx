import { useSelector } from 'react-redux'

import Home from './Containers/container/Home'
import { RootReducer } from './store'
import GlobalStyles from './styles/global'

function App() {
  // CORREÇÃO: Adicionado o '.items' para acessar a Array correta dentro do objeto da Store
  const contacts = useSelector((state: RootReducer) => state.contacts.items)

  return (
    <>
      {/* Aplica as regras de CSS globais e reset em todo o app */}
      <GlobalStyles />

      {/* Renderiza o container principal com toda a lógica de modais e busca */}
      <Home />

      {/* Exemplo de rodapé ou indicador global usando a informação do Redux */}
      <div style={{ textAlign: 'center', padding: '16px', color: '#8a8478' }}>
        {/* CORREÇÃO: Verificação segura antes de ler o .length */}
        Total de contatos na agenda:{' '}
        <strong>{contacts ? contacts.length : 0}</strong>
      </div>
    </>
  )
}

export default App
