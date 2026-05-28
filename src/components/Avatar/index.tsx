import * as S from './styles'

type Props = {
  name: string
  size?: number
}

const Avatar = ({ name, size = 44 }: Props) => {
  const colors = [
    '#c8502a',
    '#4a7c6f',
    '#7c4a6f',
    '#4a5f7c',
    '#6f7c4a',
    '#7c6f4a'
  ]

  const idx = name ? name.charCodeAt(0) % colors.length : 0

  // Fallback caso venha um nome vazio por erro da API/input
  const initials = name
    ? name
        .split(' ')
        .slice(0, 2)
        .map((word) => word[0])
        .join('')
        .toUpperCase()
    : '??'

  return (
    <S.Container size={size} background={colors[idx]}>
      {initials}
    </S.Container>
  )
}

export default Avatar
