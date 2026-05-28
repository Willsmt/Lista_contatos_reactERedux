import { Icon, icons } from '../../utils/icons'

import * as S from './styles'

type Props = {
  name: string
  onConfirm: () => void
  onClose: () => void
}

const ConfirmDialog = ({ name, onConfirm, onClose }: Props) => {
  return (
    <>
      <S.Content>
        <S.IconBox>
          <Icon d={icons.trash} />
        </S.IconBox>

        <S.Title>Remover contato?</S.Title>

        <S.Description>
          <strong>{name}</strong> será removido permanentemente da sua lista de
          contatos.
        </S.Description>
      </S.Content>

      <S.Footer>
        <S.CancelButton onClick={onClose}>Cancelar</S.CancelButton>

        <S.RemoveButton onClick={onConfirm}>
          <Icon d={icons.trash} size={15} stroke="#fff" />
          Remover
        </S.RemoveButton>
      </S.Footer>
    </>
  )
}

export default ConfirmDialog
