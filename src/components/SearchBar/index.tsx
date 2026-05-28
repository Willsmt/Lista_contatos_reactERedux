import Icon from '../Icon'
import { icons } from '../../utils/icons'
import * as S from './styles'

type Props = {
  value: string
  onChange: (value: string) => void
}

const SearchBar = ({ value, onChange }: Props) => {
  return (
    <S.Container>
      <S.IconWrapper>
        <Icon d={icons.search} size={18} />
      </S.IconWrapper>

      <S.Input
        type="text"
        placeholder="Buscar contatos por nome, e-mail ou telefone..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </S.Container>
  )
}

export default SearchBar
