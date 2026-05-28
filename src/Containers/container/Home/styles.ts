import styled from 'styled-components'

export const Container = styled.div`
  min-height: 100vh;
  background-color: #f5f3ee; /* O fundo creme suave da primeira imagem */
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`

export const PageBox = styled.div`
  width: 100%;
  max-width: 540px; /* Um pouco mais largo para dar o respiro perfeito dos cards */
  background-color: #fbfaf8; /* Fundo interno limpo */
  border-radius: 16px; /* Curvatura suave idêntica à foto */
  box-shadow: 0 4px 24px rgba(15, 14, 19, 0.05);
  display: flex;
  flex-direction: column;
  overflow: hidden;
`

export const HeaderWrapper = styled.div`
  background-color: ${({ theme }) => theme.colors.ink};
  width: 100%;
`

export const Main = styled.main`
  width: 100%;
  padding: 40px 32px;
`

export const Content = styled.div`
  display: flex;
  flex-direction: column;
`

export const PageTitle = styled.h2`
  font-family: 'DM Sans', sans-serif; /* Mudado para DM Sans para ficar reto e limpo */
  font-weight: 700;
  font-size: 32px;
  color: ${({ theme }) => theme.colors.ink};
  letter-spacing: -0.5px;
`

export const CounterText = styled.p`
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.muted};
  margin-top: 4px;
  margin-bottom: 24px;
`

export const SearchSection = styled.div`
  margin-bottom: 24px;
`

export const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`

export const EmptyState = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 40px 20px;
  color: #7a7672;
  font-family: 'DM Sans', sans-serif;
  font-size: 14px;

  p {
    font-size: 16px;
    margin: 8px 0 4px;
    color: #0f0e13;
  }
`
