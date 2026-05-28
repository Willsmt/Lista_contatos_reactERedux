import styled from 'styled-components'

export const Container = styled.div`
  width: 100%;
`

export const Input = styled.input`
  width: 100%;
  padding: 14px 16px;

  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 12px;

  background-color: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.ink};

  font-size: 16px;

  transition: all 0.2s ease;

  &:focus {
    outline: none;

    border-color: ${({ theme }) => theme.colors.accent};

    box-shadow: 0 0 0 3px rgba(200, 80, 42, 0.15);
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.muted};
  }
`
