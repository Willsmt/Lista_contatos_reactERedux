import { ReactNode } from 'react'

import { Wrapper } from './styles'

type Props = {
  children: ReactNode
}

const Container = ({ children }: Props) => {
  return <Wrapper>{children}</Wrapper>
}

export default Container
