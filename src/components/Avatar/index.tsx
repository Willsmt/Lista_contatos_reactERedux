import { Container } from './styles'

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

  const idx = name.charCodeAt(0) % colors.length

  const initials = name
    .split(' ')
    .slice(0, 2)
    .map((word) => word[0])
    .join('')
    .toUpperCase()

  return (
    <Container size={size} background={colors[idx]}>
      {initials}
    </Container>
  )
}

export default Avatar
