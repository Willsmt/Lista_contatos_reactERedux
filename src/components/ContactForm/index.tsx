import { useEffect, useRef, useState } from 'react'

import Icon from '../Icon'
import { icons } from '../../utils/icons'

import {
  Header,
  Title,
  CloseButton,
  FormContainer,
  Field,
  Label,
  InputWrapper,
  IconContainer,
  Input,
  ErrorMessage,
  Footer,
  CancelButton,
  SaveButton
} from './styles'

type FormData = {
  name: string
  email: string
  phone: string
}

type Props = {
  title: string
  onClose: () => void
  onSave: (data: FormData) => void
  contact?: FormData | null // Atualizado para aceitar o estado da Home
}

const ContactForm = ({ title, onClose, onSave, contact }: Props) => {
  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    phone: ''
  })

  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phone: ''
  })

  const nameRef = useRef<HTMLInputElement>(null)

  // Foco no primeiro input ao abrir o formulário
  useEffect(() => {
    nameRef.current?.focus()
  }, [])

  // Sincroniza o estado interno do form quando o contato para edição mudar
  useEffect(() => {
    if (contact) {
      setForm(contact)
    } else {
      setForm({ name: '', email: '', phone: '' })
    }
    // Limpa os erros ao mudar de contato ou resetar
    setErrors({ name: '', email: '', phone: '' })
  }, [contact])

  const validate = () => {
    const newErrors = {
      name: '',
      email: '',
      phone: ''
    }

    if (!form.name.trim()) {
      newErrors.name = 'Nome é obrigatório'
    }

    if (!form.email.trim()) {
      newErrors.email = 'E-mail é obrigatório'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'E-mail inválido'
    }

    if (!form.phone.trim()) {
      newErrors.phone = 'Telefone é obrigatório'
    }

    return newErrors
  }

  const handleSubmit = () => {
    const validationErrors = validate()
    setErrors(validationErrors)

    const hasErrors = Object.values(validationErrors).some(Boolean)
    if (hasErrors) return

    onSave(form)
  }

  return (
    <>
      <Header>
        <Title>{title}</Title>

        <CloseButton onClick={onClose}>
          <Icon d={icons.x} size={20} />
        </CloseButton>
      </Header>

      <FormContainer>
        <Field>
          <Label>Nome Completo</Label>

          <InputWrapper>
            <IconContainer>
              <Icon d={icons.user} size={16} />
            </IconContainer>

            <Input
              ref={nameRef}
              value={form.name}
              hasError={!!errors.name}
              placeholder="Ex: João da Silva"
              onChange={(event) =>
                setForm({
                  ...form,
                  name: event.target.value
                })
              }
            />
          </InputWrapper>

          {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
        </Field>

        <Field>
          <Label>E-mail</Label>

          <InputWrapper>
            <IconContainer>
              <Icon d={icons.mail} size={16} />
            </IconContainer>

            <Input
              value={form.email}
              hasError={!!errors.email}
              placeholder="Ex: joao@email.com"
              onChange={(event) =>
                setForm({
                  ...form,
                  email: event.target.value
                })
              }
            />
          </InputWrapper>

          {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
        </Field>

        <Field>
          <Label>Telefone</Label>

          <InputWrapper>
            <IconContainer>
              <Icon d={icons.phone} size={16} />
            </IconContainer>

            <Input
              value={form.phone}
              hasError={!!errors.phone}
              placeholder="Ex: (11) 99999-9999"
              onChange={(event) =>
                setForm({
                  ...form,
                  phone: event.target.value
                })
              }
            />
          </InputWrapper>

          {errors.phone && <ErrorMessage>{errors.phone}</ErrorMessage>}
        </Field>
      </FormContainer>

      <Footer>
        <CancelButton onClick={onClose}>Cancelar</CancelButton>

        <SaveButton onClick={handleSubmit}>
          <Icon d={icons.check} size={15} stroke="#fff" />
          Salvar
        </SaveButton>
      </Footer>
    </>
  )
}

export default ContactForm
