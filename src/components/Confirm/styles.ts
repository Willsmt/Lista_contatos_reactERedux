// src/components/Confirm/styles.ts

import styled from 'styled-components'

export const Container = styled.div`
  padding: 1.5rem 1.75rem 1rem;
`

export const IconWrapper = styled.div`
  width: 48px;
  height: 48px;

  border-radius: 12px;

  background: #fef0ec;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-bottom: 1rem;
`

export const Title = styled.h2`
  margin-bottom: 8px;

  font-family: 'Syne', sans-serif;

  font-size: 18px;

  font-weight: 800;
`

export const Description = styled.p`
  font-size: 14px;

  line-height: 1.6;

  color: ${({ theme }) => theme.colors.muted};
`

export const Strong = styled.strong`
  color: ${({ theme }) => theme.colors.ink};
`

export const Footer = styled.div`
  padding: 0 1.75rem 1.5rem;

  display: flex;
  justify-content: flex-end;

  gap: 10px;
`

export const CancelButton = styled.button`
  padding: 9px 20px;

  border-radius: 10px;

  border: 1.5px solid ${({ theme }) => theme.colors.border};

  background: transparent;

  cursor: pointer;

  font-family: 'DM Sans', sans-serif;

  font-size: 14px;

  font-weight: 500;

  color: ${({ theme }) => theme.colors.muted};
`

export const RemoveButton = styled.button`
  padding: 9px 22px;

  border: none;

  border-radius: 10px;

  background: ${({ theme }) => theme.colors.accent};

  color: #fff;

  cursor: pointer;

  display: flex;
  align-items: center;
  gap: 6px;

  font-family: 'Syne', sans-serif;

  font-size: 14px;

  font-weight: 700;

  letter-spacing: 0.02em;
`
