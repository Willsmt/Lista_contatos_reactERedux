type Props = {
  onAdd: () => void
}

const Header = ({ onAdd }: Props) => {
  return (
    <header>
      <h1>Contatos</h1>
      <button onClick={onAdd}>Novo contato</button>
    </header>
  )
}

export default Header
