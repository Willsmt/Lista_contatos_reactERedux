// src/components/ContactForm/styles.ts

import styled from 'styled-components'

export const Header = styled.div`
  padding: 1.5rem 1.75rem 1.25rem;

  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const Title = styled.h2`
  font-family: 'Syne', sans-serif;

  font-weight: 800;

  font-size: 20px;

  letter-spacing: -0.01em;
`

export const CloseButton = styled.button`
  background: transparent;

  border: none;

  cursor: pointer;

  padding: 6px;

  border-radius: 8px;

  color: ${({ theme }) => theme.colors.muted};

  display: flex;
`

export const FormContainer = styled.div`
  padding: 1.5rem 1.75rem;
`

export const Field = styled.div`
  margin-bottom: 1.25rem;
`

export const Label = styled.label`
  display: block;

  margin-bottom: 6px;

  font-family: 'Syne', sans-serif;

  font-weight: 600;

  font-size: 12px;

  letter-spacing: 0.08em;

  text-transform: uppercase;

  color: ${({ theme }) => theme.colors.muted};
`

export const InputWrapper = styled.div`
  position: relative;
`

export const IconContainer = styled.span`
  position: absolute;

  left: 14px;

  top: 50%;

  transform: translateY(-50%);

  color: ${({ theme }) => theme.colors.muted};

  display: flex;

  pointer-events: none;
`

type InputProps = {
  hasError: boolean
}

export const Input = styled.input<InputProps>`
  width: 100%;

  padding: 10px 14px 10px 40px;

  border-radius: 10px;

  outline: none;

  font-size: 15px;

  font-family: 'DM Sans', sans-serif;

  background: ${({ theme }) => theme.colors.paper};

  color: ${({ theme }) => theme.colors.ink};

  border: 1.5px solid
    ${({ hasError, theme }) => (hasError ? '#e05c3a' : theme.colors.border)};

  &:focus {
    border-color: ${({ theme }) => theme.colors.ink};
  }
`

export const ErrorMessage = styled.p`
  margin-top: 4px;

  color: #e05c3a;

  font-size: 12px;

  font-style: italic;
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

  font-weight: 500;

  font-size: 14px;

  color: ${({ theme }) => theme.colors.muted};
`

export const SaveButton = styled.button`
  padding: 9px 22px;

  border-radius: 10px;

  border: none;

  background: ${({ theme }) => theme.colors.ink};

  cursor: pointer;

  color: #fff;

  display: flex;
  align-items: center;
  gap: 6px;

  font-family: 'Syne', sans-serif;

  font-size: 14px;

  font-weight: 700;

  letter-spacing: 0.02em;
`
