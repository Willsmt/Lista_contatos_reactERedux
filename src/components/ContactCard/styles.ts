import styled from 'styled-components'

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.white};

  border: 1.5px solid ${({ theme }) => theme.colors.border};

  border-radius: 14px;

  padding: 1.125rem 1.25rem;

  display: flex;

  align-items: center;

  gap: 1rem;

  box-shadow: ${({ theme }) => theme.shadows.sm};

  cursor: default;

  transition: all 0.15s ease;

  &:hover {
    transform: translateY(-2px);

    box-shadow: ${({ theme }) => theme.shadows.lg};
  }
`

export const Info = styled.div`
  flex: 1;

  min-width: 0;
`

export const Name = styled.p`
  font-family: 'Syne', sans-serif;

  font-weight: 700;

  font-size: 15.5px;

  margin-bottom: 5px;

  overflow: hidden;

  text-overflow: ellipsis;

  white-space: nowrap;
`

export const ContactDetails = styled.div`
  display: flex;

  flex-wrap: wrap;

  gap: 0.4rem 1.25rem;
`

export const Detail = styled.span`
  display: flex;

  align-items: center;

  gap: 5px;

  font-size: 13px;

  color: ${({ theme }) => theme.colors.muted};
`

export const DetailText = styled.span`
  overflow: hidden;

  text-overflow: ellipsis;

  white-space: nowrap;

  max-width: 180px;
`

export const Actions = styled.div`
  display: flex;

  gap: 6px;

  flex-shrink: 0;
`

type ButtonProps = {
  variant: 'edit' | 'remove'
}

export const ActionButton = styled.button<ButtonProps>`
  width: 34px;

  height: 34px;

  border-radius: 9px;

  border: none;

  cursor: pointer;

  display: flex;

  align-items: center;

  justify-content: center;

  transition: filter 0.15s ease;

  background: ${({ variant }) => (variant === 'edit' ? '#f0f5f4' : '#fef4f1')};

  color: ${({ variant }) => (variant === 'edit' ? '#4a7c6f' : '#c8502a')};

  &:hover {
    filter: brightness(0.93);
  }
`
