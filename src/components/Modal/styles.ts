// src/components/Modal/styles.ts

import styled from 'styled-components'

export const Overlay = styled.div`
  position: fixed;
  inset: 0;
  z-index: 200;

  background: rgba(15, 14, 19, 0.55);

  backdrop-filter: blur(4px);

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 1rem;
`

export const Content = styled.div`
  width: 100%;
  max-width: 480px;

  background: ${({ theme }) => theme.colors.white};

  border-radius: 16px;

  overflow: hidden;

  box-shadow: 0 24px 64px rgba(15, 14, 19, 0.22);

  animation: modalIn 0.2s ease;
`
