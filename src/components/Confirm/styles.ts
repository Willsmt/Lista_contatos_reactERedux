import styled from 'styled-components'

export const Container = styled.div`
  padding: 24px 28px 16px; /* Equivalente ao 1.5rem 1.75rem 1rem */
`

export const IconWrapper = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: #fef0ec; /* Fundo suave avermelhado para o alerta */
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
`

export const Title = styled.h2`
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 18px;
  color: ${({ theme }) => theme.colors.ink};
  margin-bottom: 8px;
`

export const Description = styled.p`
  color: ${({ theme }) => theme.colors.muted};
  font-size: 14px;
  line-height: 1.6;
`

export const Strong = styled.strong`
  color: ${({ theme }) => theme.colors.ink};
  font-weight: 700;
`

export const Footer = styled.div`
  padding: 0 28px 24px;
  display: flex;
  gap: 10px;
  justify-content: flex-end;
`

export const CancelButton = styled.button`
  padding: 9px 20px;
  border-radius: 10px;
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  background: transparent;
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.muted};
  transition: all 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.cream};
  }
`

export const RemoveButton = styled.button`
  padding: 9px 22px;
  border-radius: 10px;
  background: ${({ theme }) =>
    theme.colors.accent}; /* Usa o seu tom de terra (#c8502a) */
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 14px;
  color: #ffffff;
  letter-spacing: 0.02em;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: filter 0.15s ease;

  &:hover {
    filter: brightness(0.9);
  }
`
