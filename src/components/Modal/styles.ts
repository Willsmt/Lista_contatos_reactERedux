import styled, { keyframes } from 'styled-components'

// Animação idêntica ao @keyframes modalIn do seu código original
const modalIn = keyframes`
  from {
    opacity: 0;
    transform: scale(0.96) translateY(8px);
  }
  to {
    opacity: 1;
    transform: none;
  }
`

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 200;
  background: rgba(15, 14, 19, 0.55); /* Opacidade ideal baseada no seu --ink */
  backdrop-filter: blur(4px); /* O efeito borrado elegante no fundo */

  display: flex;
  align-items: center;
  justify-content: center;
  padding: 16px;
`

export const Content = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: 16px;
  width: 100%;
  max-width: 480px;
  box-shadow: 0 24px 64px rgba(15, 14, 19, 0.22);
  overflow: hidden;

  /* Aplica a animação de entrada suave */
  animation: ${modalIn} 0.2s ease forwards;
`
