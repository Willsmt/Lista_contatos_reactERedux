import styled from 'styled-components'

export const Content = styled.div`
  padding: 1.5rem 1.75rem 1rem;
`

export const IconBox = styled.div`
  width: 48px;
  height: 48px;

  border-radius: 12px;

  background: #fef0ec;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-bottom: 1rem;

  color: ${({ theme }) => theme.colors.accent};
`

export const Title = styled.h2`
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 18px;

  margin-bottom: 8px;
`

export const Description = styled.p`
  color: ${({ theme }) => theme.colors.muted};

  font-size: 14px;

  line-height: 1.6;

  strong {
    color: ${({ theme }) => theme.colors.ink};
  }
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

  font-size: 14px;
  font-weight: 500;

  color: ${({ theme }) => theme.colors.muted};
`

export const RemoveButton = styled.button`
  padding: 9px 22px;

  border-radius: 10px;
  border: none;

  background: ${({ theme }) => theme.colors.accent};

  cursor: pointer;

  display: flex;
  align-items: center;
  gap: 6px;

  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: 14px;

  color: #fff;

  letter-spacing: 0.02em;
`
