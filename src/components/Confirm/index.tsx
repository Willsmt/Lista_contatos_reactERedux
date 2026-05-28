// src/components/Confirm/index.tsx

import Icon from '../Icon'

import { icons } from '../../utils/icons'

import {
  Container,
  IconWrapper,
  Title,
  Description,
  Strong,
  Footer,
  CancelButton,
  RemoveButton
} from './styles'

type Props = {
  name: string
  onClose: () => void
  onConfirm: () => void
}

const Confirm = ({ name, onClose, onConfirm }: Props) => {
  return (
    <>
      <Container>
        <IconWrapper>
          <Icon d={icons.trash} size={22} stroke="#c8502a" />
        </IconWrapper>

        <Title>Remover contato?</Title>

        <Description>
          <Strong>{name}</Strong> será removido permanentemente da sua lista de
          contatos.
        </Description>
      </Container>

      <Footer>
        <CancelButton onClick={onClose}>Cancelar</CancelButton>

        <RemoveButton onClick={onConfirm}>
          <Icon d={icons.trash} size={15} stroke="#fff" />
          Remover
        </RemoveButton>
      </Footer>
    </>
  )
}

export default Confirm
