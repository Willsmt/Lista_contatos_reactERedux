import styled from 'styled-components'

export const Container = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
`

export const IconWrapper = styled.div`
  position: absolute;
  left: 16px;
  color: ${({ theme }) => theme.colors.muted};
  display: flex;
  align-items: center;
  pointer-events: none; /* Garante que o clique passe direto para o input */
`

export const Input = styled.input`
  width: 100%;
  height: 48px;
  padding: 0 16px 0 46px; /* Recuo para dar espaço à lupa */
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  font-family: 'DM Sans', sans-serif;
  font-size: 14.5px;
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.ink};
  transition: all 0.15s ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.muted};
    opacity: 0.65;
  }

  &:focus {
    outline: none;
    border-color: ${({ theme }) =>
      theme.colors.accent2}; /* Verde institucional */
    box-shadow: 0 0 0 3px rgba(74, 124, 111, 0.1); /* Sombra suave de foco */
  }
`
