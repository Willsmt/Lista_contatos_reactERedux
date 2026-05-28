import styled from 'styled-components'

// Definimos o tipo para o ActionButton conseguir ler a variante no TypeScript
type ActionButtonProps = {
  variant: 'edit' | 'remove'
}

export const Card = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border: 1.5px solid ${({ theme }) => theme.colors.border};
  border-radius: 14px;
  padding: 18px 20px;

  display: flex;
  align-items: center;
  gap: 16px;

  box-shadow: ${({ theme }) =>
    theme.shadows.sm || '0 2px 12px rgba(15,14,19,0.08)'};
  transition: all 0.15s ease;
  cursor: default;

  &:hover {
    background: #ffffff;
    box-shadow: ${({ theme }) =>
      theme.shadows.lg || '0 8px 32px rgba(15,14,19,0.14)'};
    transform: translateY(-2px);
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
  color: ${({ theme }) => theme.colors.ink};
  margin-bottom: 5px;

  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`

export const ContactDetails = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px 20px;
`

export const Detail = styled.span`
  display: flex;
  align-items: center;
  gap: 5px;
  color: ${({ theme }) => theme.colors.muted};

  svg {
    color: ${({ theme }) => theme.colors.muted};
    flex-shrink: 0;
  }
`

export const DetailText = styled.span`
  font-size: 13px;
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

// CORREÇÃO: Passamos a usar a estrutura 'ActionButtonProps' aqui!
export const ActionButton = styled.button<ActionButtonProps>`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.15s ease;

  /* Cores baseadas estritamente na imagem do protótipo */
  background-color: ${({ variant }) =>
    variant === 'edit' ? '#f4f7f6' : '#fdf5f2'};

  color: ${({ variant, theme }) =>
    variant === 'edit' ? theme.colors.accent2 : theme.colors.accent};

  &:hover {
    background-color: ${({ variant }) =>
      variant === 'edit' ? '#e9f0ee' : '#fbece7'};
  }
`
// Adicione ou atualize esse export dentro do styles.ts do seu ContactCard
export const AvatarWrapper = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background-color: #c8502a; /* Laranja terracota padrão */
  color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-family: 'DM Sans', sans-serif;
  font-weight: 700;
  font-size: 16px;
  flex-shrink: 0;

  /* Estilização dinâmica para alternar cores se você quiser aproximar da imagem */
  &:nth-child(odd) {
    background-color: #3a6351; /* Ex: Verde para o segundo card */
  }
`
