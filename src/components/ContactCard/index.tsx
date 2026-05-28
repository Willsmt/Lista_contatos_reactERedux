import Avatar from '../Avatar'

import Icon from '../Icon'

import {
  ActionButton,
  Actions,
  Card,
  ContactDetails,
  Detail,
  DetailText,
  Info,
  Name
} from './styles'

type Props = {
  contact: {
    id: number
    name: string
    email: string
    phone: string
  }

  onEdit: () => void

  onDelete: () => void
}

const icons = {
  mail: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm18 2l-10 7L2 6',

  phone:
    'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.8 13.6a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.75 3h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 10.9a16 16 0 0 0 6.09 6.09l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z',

  edit: [
    'M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7',

    'M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z'
  ],

  trash: ['M3 6h18', 'M8 6V4h8v2', 'M19 6l-1 14H6L5 6']
}

const ContactCard = ({ contact, onEdit, onDelete }: Props) => {
  return (
    <Card>
      <Avatar name={contact.name} />

      <Info>
        <Name>{contact.name}</Name>

        <ContactDetails>
          <Detail>
            <Icon d={icons.mail} size={13} />

            <DetailText>{contact.email}</DetailText>
          </Detail>

          <Detail>
            <Icon d={icons.phone} size={13} />

            <DetailText>{contact.phone}</DetailText>
          </Detail>
        </ContactDetails>
      </Info>

      <Actions>
        <ActionButton variant="edit" onClick={onEdit} title="Editar">
          <Icon d={icons.edit} size={15} />
        </ActionButton>

        <ActionButton variant="remove" onClick={onDelete} title="Remover">
          <Icon d={icons.trash} size={15} />
        </ActionButton>
      </Actions>
    </Card>
  )
}

export default ContactCard
