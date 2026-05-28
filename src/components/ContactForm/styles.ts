import styled from 'styled-components'

type InputProps = {
  hasError?: boolean
}

export const Header = styled.header`
  padding: 24px 28px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: space-between;
`

export const Title = styled.h2`
  font-family: 'Syne', sans-serif;
  font-weight: 800;
  font-size: 18px;
  color: ${({ theme }) => theme.colors.ink};
`

export const CloseButton = styled.button`
  color: ${({ theme }) => theme.colors.muted};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: color 0.15s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.ink};
  }
`

export const FormContainer = styled.div`
  padding: 24px 28px;
  display: flex;
  flex-direction: column;
  gap: 20px;
`

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`

export const Label = styled.label`
  font-size: 13px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.muted};
`

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`

export const IconContainer = styled.div`
  position: absolute;
  left: 14px;
  color: ${({ theme }) => theme.colors.muted};
  display: flex;
  align-items: center;
  pointer-events: none;
`

export const Input = styled.input<InputProps>`
  width: 100%;
  height: 44px;
  padding: 0 16px 0 40px; /* Dá o recuo para o ícone não sobrepor o texto */
  border-radius: 10px;
  font-size: 14px;
  background: #ffffff;
  color: ${({ theme }) => theme.colors.ink};
  font-family: 'DM Sans', sans-serif;
  transition: all 0.15s ease;

  /* Lógica dinâmica para pintar a borda de vermelho se houver erro */
  border: 1.5px solid
    ${({ hasError, theme }) =>
      hasError ? theme.colors.accent : theme.colors.border};

  &:focus {
    outline: none;
    border-color: ${({ hasError, theme }) =>
      hasError ? theme.colors.accent : theme.colors.accent2};
    box-shadow: 0 0 0 3px
      ${({ hasError, theme }) =>
        hasError ? 'rgba(200, 80, 42, 0.1)' : 'rgba(74, 124, 111, 0.1)'};
  }

  &::placeholder {
    color: ${({ theme }) => theme.colors.muted};
    opacity: 0.6;
  }
`

export const ErrorMessage = styled.span`
  font-size: 12px;
  color: ${({ theme }) => theme.colors.accent};
  font-weight: 500;
  margin-top: 2px;
`

export const Footer = styled.footer`
  padding: 16px 28px 24px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  gap: 10px;
  justify-content: flex-end;
`

export const CancelButton = styled.button`
  padding: 10px 20px;
  border-radius: 10px;
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  font-family: 'DM Sans', sans-serif;
  font-weight: 500;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.muted};
  transition: all 0.15s ease;

  &:hover {
    background: ${({ theme }) => theme.colors.cream};
  }
`

export const SaveButton = styled.button`
  padding: 10px 24px;
  border-radius: 10px;
  background: ${({ theme }) =>
    theme.colors.accent2}; /* Verde escuro institucional */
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
