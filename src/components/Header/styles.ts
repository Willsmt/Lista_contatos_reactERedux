import styled from 'styled-components'

export const Container = styled.header`
  max-width: 720px;
  margin: 0 auto;
  width: 100%;
  height: 80px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const Title = styled.h1`
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 22px;
  color: #ffffff; /* Texto branco no topo escuro */
  display: flex;
  align-items: center;
  gap: 10px;
`

export const AddButton = styled.button`
  padding: 10px 20px;
  border-radius: 8px;
  background-color: ${({ theme }) =>
    theme.colors.accent}; /* Laranja terracota */
  font-family: 'DM Sans', sans-serif;
  font-weight: 700;
  font-size: 14px;
  color: #ffffff;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: opacity 0.15s ease;

  &:hover {
    opacity: 0.9;
  }
`
