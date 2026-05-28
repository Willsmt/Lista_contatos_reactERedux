import styled from 'styled-components'

export const Container = styled.div`
  min-height: 100vh;
  background-color: ${({ theme }) => theme.colors.paper};

  display: flex;
  flex-direction: column;
`

export const HeaderWrapper = styled.header`
  width: 100%;
  padding: 24px 32px;

  display: flex;
  justify-content: space-between;
  align-items: center;

  background-color: ${({ theme }) => theme.colors.white};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`

export const Main = styled.main`
  flex: 1;

  display: flex;
  justify-content: center;

  padding: 32px;
`

export const Content = styled.div`
  width: 100%;
  max-width: 720px; /* Alinhado com o maxWidth: 720 do seu HTML original */

  display: flex;
  flex-direction: column;
  gap: 24px;
`

export const SearchSection = styled.div`
  width: 100%;
`

export const List = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 11px; /* Próximo ao gap: '0.7rem' do original */
  padding: 0;
  margin: 0;
`

export const EmptyState = styled.div`
  padding: 64px 16px; /* Alinhado ao padding: '4rem 1rem' do original */

  text-align: center;

  color: ${({ theme }) => theme.colors.muted};

  border: 1px dashed ${({ theme }) => theme.colors.border};
  border-radius: 12px;
`
