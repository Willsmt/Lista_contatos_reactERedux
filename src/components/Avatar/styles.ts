import styled from 'styled-components'

type Props = {
  size: number
  background: string
}

export const Container = styled.div<Props>`
  width: ${({ size }) => `${size}px`};
  height: ${({ size }) => `${size}px`};
  border-radius: 50%;
  background: ${({ background }) => background};

  /* AJUSTE DE SEGURANÇA: Fallback para '#ffffff' caso o tema falhe */
  color: ${({ theme }) => theme.colors.white || '#ffffff'};

  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: ${({ size }) => `${size * 0.36}px`};
  letter-spacing: 0.02em;
`
