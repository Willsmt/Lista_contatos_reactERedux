import * as S from './styles'

type Props = {
  value: string
  onChange: (value: string) => void
}

const SearchBar = ({ value, onChange }: Props) => {
  return (
    <S.Container>
      <S.Input
        type="text"
        placeholder="Buscar contatos..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </S.Container>
  )
}

export default SearchBar
