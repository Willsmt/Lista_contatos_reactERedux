import styled from 'styled-components'

export const Container = styled.header`
  background: ${({ theme }) => theme.colors.ink};

  height: 68px;

  position: sticky;

  top: 0;

  z-index: 100;

  display: flex;

  align-items: center;

  justify-content: space-between;

  padding: 0 clamp(1.25rem, 5vw, 2.5rem);

  border-bottom: 1px solid rgba(255, 255, 255, 0.07);
`

export const LogoArea = styled.div`
  display: flex;

  align-items: center;

  gap: 10px;
`

export const IconBox = styled.div`
  width: 34px;

  height: 34px;

  border-radius: 9px;

  background: ${({ theme }) => theme.colors.accent};

  display: flex;

  align-items: center;

  justify-content: center;
`

export const Title = styled.span`
  font-family: 'Syne', sans-serif;

  font-weight: 800;

  font-size: 18px;

  color: ${({ theme }) => theme.colors.white};

  letter-spacing: -0.01em;
`

export const AddButton = styled.button`
  display: flex;

  align-items: center;

  gap: 7px;

  padding: 8px 18px;

  border-radius: 10px;

  border: none;

  background: ${({ theme }) => theme.colors.accent};

  cursor: pointer;

  font-family: 'Syne', sans-serif;

  font-weight: 700;

  font-size: 13.5px;

  color: ${({ theme }) => theme.colors.white};

  letter-spacing: 0.03em;

  transition: background 0.15s ease;

  &:hover {
    background: #b8441f;
  }
`
