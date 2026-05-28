// src/components/Modal/index.tsx

import { useEffect, ReactNode } from 'react'

import { Overlay, Content } from './styles'

type Props = {
  open: boolean
  onClose: () => void
  children: ReactNode
}

const Modal = ({ open, onClose, children }: Props) => {
  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener('keydown', handler)

    return () => {
      window.removeEventListener('keydown', handler)
    }
  }, [onClose])

  if (!open) return null

  return (
    <Overlay onClick={onClose}>
      <Content onClick={(event) => event.stopPropagation()}>{children}</Content>
    </Overlay>
  )
}

export default Modal
