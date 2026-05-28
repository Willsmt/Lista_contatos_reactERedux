import Icon from '../Icon'
import { icons } from '../../utils/icons'
import * as S from './styles'

type Props = {
  onAdd: () => void
}

const Header = ({ onAdd }: Props) => {
  return (
    <S.Container>
      <S.Title>Contatos</S.Title>

      <S.AddButton onClick={onAdd}>
        <Icon d={icons.plus} size={15} stroke="#fff" />
        Novo contato
      </S.AddButton>
    </S.Container>
  )
}

export default Header
