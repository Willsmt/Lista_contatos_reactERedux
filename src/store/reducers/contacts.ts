import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import Contact from '../../models/Contact'

type ContactsState = {
  items: Contact[]
}

const initialState: ContactsState = {
  items: [
    {
      id: 1,
      name: 'Ana',
      email: 'ana@email.com',
      phone: '(11) 99999-9999'
    }
  ]
}

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    // MELHORIA: O payload agora aceita o contato SEM o ID (Omit<Contact, 'id'>)
    addContact: (state, action: PayloadAction<Omit<Contact, 'id'>>) => {
      // Descobre o próximo ID lógico baseado no último item da lista
      const nextId =
        state.items.length > 0 ? state.items[state.items.length - 1].id + 1 : 1

      const newContact = { id: nextId, ...action.payload }
      state.items.push(newContact)
    },

    removeContact: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter(
        (contact) => contact.id !== action.payload
      )
    },

    editContact: (state, action: PayloadAction<Contact>) => {
      const index = state.items.findIndex(
        (contact) => contact.id === action.payload.id
      )

      if (index >= 0) {
        state.items[index] = action.payload
      }
    }
  }
})

export const { addContact, removeContact, editContact } = contactsSlice.actions

export default contactsSlice.reducer
