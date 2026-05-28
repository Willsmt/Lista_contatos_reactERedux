import { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'

import * as S from './styles'

import Header from '../../../components/Header'
import SearchBar from '../../../components/SearchBar'
import ContactCard from '../../../components/ContactCard'
import ContactForm from '../../../components/ContactForm'
import Modal from '../../../components/Modal'
import ConfirmDialog from '../../../components/Confirm'

import { RootReducer, AppDispatch } from '../../../store'
import {
  addContact,
  removeContact,
  editContact
} from '../../../store/reducers/contacts'
import Contact from '../../../models/Contact'

type FormData = Omit<Contact, 'id'> & { id?: number }

const Home = () => {
  const dispatch = useDispatch<AppDispatch>()
  const contacts = useSelector((state: RootReducer) => state.contacts.items)

  const [search, setSearch] = useState('')
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingContact, setEditingContact] = useState<Contact | null>(null)

  const [isConfirmOpen, setIsConfirmOpen] = useState(false)
  const [contactToDelete, setContactToDelete] = useState<Contact | null>(null)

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

  const handleSave = (data: FormData) => {
    if (editingContact) {
      dispatch(
        editContact({
          id: editingContact.id,
          name: data.name,
          email: data.email,
          phone: data.phone
        })
      )
    } else {
      dispatch(
        addContact({
          name: data.name,
          email: data.email,
          phone: data.phone
        })
      )
    }
    setIsFormOpen(false)
    setEditingContact(null)
  }

  const handleEdit = (contact: Contact) => {
    setEditingContact(contact)
    setIsFormOpen(true)
  }

  const handleOpenConfirm = (contact: Contact) => {
    setContactToDelete(contact)
    setIsConfirmOpen(true)
  }

  const handleConfirmDelete = () => {
    if (contactToDelete) {
      dispatch(removeContact(contactToDelete.id))
    }
    setIsConfirmOpen(false)
    setContactToDelete(null)
  }

  return (
    <S.Container>
      <S.PageBox>
        <S.HeaderWrapper>
          <Header onAdd={() => setIsFormOpen(true)} />
        </S.HeaderWrapper>

        <S.Main>
          <S.Content>
            <S.PageTitle>Lista de Contatos</S.PageTitle>
            <S.CounterText>
              {filteredContacts.length}{' '}
              {filteredContacts.length === 1
                ? 'contato salvo'
                : 'contatos salvos'}
            </S.CounterText>

            <S.SearchSection>
              <SearchBar value={search} onChange={setSearch} />
            </S.SearchSection>

            <S.List>
              {contacts.length > 0 ? (
                search && filteredContacts.length === 0 ? (
                  <S.EmptyState>
                    Nenhum resultado encontrado para a busca
                  </S.EmptyState>
                ) : (
                  filteredContacts.map((contact) => (
                    <ContactCard
                      key={contact.id}
                      contact={contact}
                      onEdit={() => handleEdit(contact)}
                      onDelete={() => handleOpenConfirm(contact)}
                    />
                  ))
                )
              ) : (
                <S.EmptyState>
                  <p>
                    <strong>Nenhum contato ainda</strong>
                  </p>
                  <span>
                    Adicione seu primeiro contato clicando no botão acima.
                  </span>
                </S.EmptyState>
              )}
            </S.List>
          </S.Content>
        </S.Main>
      </S.PageBox>

      {isFormOpen && (
        <Modal
          open={isFormOpen}
          onClose={() => {
            setIsFormOpen(false)
            setEditingContact(null)
          }}
        >
          <ContactForm
            title={editingContact ? 'Editar Contato' : 'Novo Contato'}
            contact={editingContact}
            onSave={handleSave}
            onClose={() => {
              setIsFormOpen(false)
              setEditingContact(null)
            }}
          />
        </Modal>
      )}

      {isConfirmOpen && contactToDelete && (
        <Modal
          open={isConfirmOpen}
          onClose={() => {
            setIsConfirmOpen(false)
            setContactToDelete(null)
          }}
        >
          <ConfirmDialog
            name={contactToDelete.name}
            onConfirm={handleConfirmDelete}
            onClose={() => {
              setIsConfirmOpen(false)
              setContactToDelete(null)
            }}
          />
        </Modal>
      )}
    </S.Container>
  )
}

export default Home
