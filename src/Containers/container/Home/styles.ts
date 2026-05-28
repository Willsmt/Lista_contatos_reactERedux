import styled from 'styled-components'

export const Container = styled.div`
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.paper};
  display: flex;
  flex-direction: column;
`

// Wrapper do cabeçalho superior escuro
export const HeaderWrapper = styled.div`
  background-color: ${({ theme }) => theme.colors.ink};
  width: 100%;
`

export const Main = styled.main`
  flex: 1;
  width: 100%;
  max-width: 720px; /* Largura ideal baseada no protótipo */
  margin: 0 auto;
  padding: 40px 20px;
`

export const Content = styled.div`
  display: flex;
  flex-direction: column;
`

// Título principal "Lista de Contatos" dentro da Home
export const PageTitle = styled.h2`
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 36px;
  color: ${({ theme }) => theme.colors.ink};
  margin-bottom: 4px;
`

export const CounterText = styled.p`
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.muted};
  margin-bottom: 24px;
`

export const SearchSection = styled.div`
  margin-bottom: 24px;
`

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px; /* Espaçamento idêntico entre os cards */
`

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 60px 20px;
  color: ${({ theme }) => theme.colors.muted};
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  line-height: 1.6;

  svg {
    margin-bottom: 16px;
    opacity: 0.4;
  }
`
