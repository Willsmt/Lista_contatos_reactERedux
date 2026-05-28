import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import * as S from './styles'

import Header from '../../../components/Header'
import SearchBar from '../../../components/SearchBar'
import ContactCard from '../../../components/ContactCard'
import ContactForm from '../../../components/ContactForm'

import { RootReducer, AppDispatch } from '../../../store'
import {
  addContact,
  removeContact,
  editContact
} from '../../../store/reducers/contacts'
import Contact from '../../../models/Contact'

// Mantemos a tipagem alinhada com as propriedades tratadas no ContactForm
type FormData = Omit<Contact, 'id'> & { id?: number }

const Home = () => {
  const dispatch = useDispatch<AppDispatch>()

  // Puxa a lista mapeada de dentro de 'items'
  const contacts = useSelector((state: RootReducer) => state.contacts.items)

  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingContact, setEditingContact] = useState<Contact | null>(null)

  // Filtro performático usando useMemo
  const filteredContacts = useMemo(() => {
    const term = search.toLowerCase()

    return contacts.filter((contact) => {
      return (
        contact.name.toLowerCase().includes(term) ||
        contact.email.toLowerCase().includes(term) ||
        contact.phone.includes(term)
      )
    })
  }, [contacts, search])

  // Lógica de salvamento limpa e sem gambiarras de tipo
  const handleSave = (data: FormData) => {
    if (editingContact) {
      // Edição: Mantém o ID original do contato selecionado
      dispatch(
        editContact({
          id: editingContact.id,
          name: data.name,
          email: data.email,
          phone: data.phone
        })
      )
    } else {
      // Criação: Passa os dados limpos, deixando a geração do ID por conta do Reducer
      dispatch(
        addContact({
          name: data.name,
          email: data.email,
          phone: data.phone
        })
      )
    }

    setIsModalOpen(false)
    setEditingContact(null)
  }

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact)
    setIsModalOpen(true)
  }

  const handleDelete = (id: number) => {
    dispatch(removeContact(id))
  }

  return (
    <S.Container>
      <S.HeaderWrapper>
        <Header onAdd={() => setIsModalOpen(true)} />
      </S.HeaderWrapper>

      <S.Main>
        <S.Content>
          <S.SearchSection>
            <SearchBar value={search} onChange={setSearch} />
          </S.SearchSection>

          <S.List>
            {filteredContacts.length > 0 ? (
              filteredContacts.map((contact) => (
                <ContactCard
                  key={contact.id}
                  contact={contact}
                  onEdit={() => handleEdit(contact)}
                  onDelete={() => handleDelete(contact.id)}
                />
              ))
            ) : (
              <S.EmptyState>
                {search
                  ? 'Nenhum resultado encontrado para a busca'
                  : 'Nenhum contato encontrado'}
              </S.EmptyState>
            )}
          </S.List>
        </S.Content>
      </S.Main>

      {isModalOpen && (
        <ContactForm
          title={editingContact ? 'Editar Contato' : 'Novo Contato'}
          contact={editingContact}
          onSave={handleSave}
          onClose={() => {
            setIsModalOpen(false)
            setEditingContact(null)
          }}
        />
      )}
    </S.Container>
  )
}

export default Home
