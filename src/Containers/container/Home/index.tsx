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

// Criamos uma tipagem para o formulário (sem o ID obrigatório) para alinhar com o ContactForm
type FormData = Omit<Contact, 'id'> & { id?: number }

const Home = () => {
  const dispatch = useDispatch<AppDispatch>()

  const contacts = useSelector((state: RootReducer) => state.contacts.items)

  const [search, setSearch] = useState('')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingContact, setEditingContact] = useState<Contact | null>(null)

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

  // Ajustado para receber os dados do formulário (que podem não ter ID se for novo)
  const handleSave = (data: FormData) => {
    if (editingContact) {
      // Se estamos editando, garantimos que o ID original seja mantido
      dispatch(editContact({ ...data, id: editingContact.id } as Contact))
    } else {
      // Se é um novo contato, geramos um ID único (ex: timestamp)
      dispatch(addContact({ ...data, id: Date.now() } as Contact))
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
        {/* CORREÇÃO 1: Mudado de onNewContact para onAdd */}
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
                  // CORREÇÃO 2 & 3: Chamando as funções com os parâmetros que elas precisam
                  onEdit={() => handleEdit(contact)}
                  onDelete={() => handleDelete(contact.id)}
                />
              ))
            ) : (
              <S.EmptyState>Nenhum contato encontrado</S.EmptyState>
            )}
          </S.List>
        </S.Content>
      </S.Main>

      {isModalOpen && (
        <ContactForm
          title={editingContact ? 'Editar Contato' : 'Novo Contato'} // Corrigido para editingContact
          contact={editingContact} // Corrigido para editingContact
          onSave={handleSave} // Corrigido para handleSave
          onClose={() => {
            // Corrigido para fechar limpando os estados
            setIsModalOpen(false)
            setEditingContact(null)
          }}
        />
      )}
    </S.Container>
  )
}

export default Home
