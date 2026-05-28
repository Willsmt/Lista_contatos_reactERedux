
# 📞 ContactBook App

Uma agenda de contatos moderna, minimalista e responsiva desenvolvida em **React**, **TypeScript** e **Redux Toolkit**. O projeto foi estruturado com foco em componentização limpa, gerenciamento de estado global e uma interface de usuário estilo *widget* centralizado.

---

## 🚀 Funcionalidades

- **CRUD Completo:** Adição, listagem, edição e exclusão de contatos.
- **Filtro de Busca Inteligente:** Filtragem em tempo real por nome, e-mail ou telefone direto na barra de pesquisa.
- **Contador Dinâmico:** Feedback instantâneo do total de contatos salvos e filtrados na agenda.
- **Fluxo de Segurança:** Modal de confirmação antes de deletar qualquer contato para evitar exclusões acidentais.
- **Scroll Interno:** Área útil de contatos com rolagem independente, mantendo o cabeçalho e as ações sempre fixos na tela.

---

## 🛠️ Tecnologias Utilizadas

- **React** (v18+)
- **TypeScript** (Tipagem estática e segurança no código)
- **Redux Toolkit** (Gerenciamento de estado global para os contatos)
- **Styled Components** (Estilização baseada em componentes e CSS-in-JS)
- **Phosphor Icons** (Biblioteca de ícones moderna e leve)

---

## 📂 Estrutura de Pastas Principal

```text
src/
├── components/       # Componentes reutilizáveis (Header, SearchBar, ContactCard, Modal...)
├── containers/       # Páginas ou containers estruturais (Home)
├── models/           # Definições de classes e interfaces (Contact)
├── store/            # Configuração do Redux Toolkit e Reducers (slices)
├── styles/           # Configurações globais de CSS e temas do Styled Components
├── App.tsx           # Componente raiz


```


## 🎨 Paleta de Cores & Identidade Visual

O design utiliza um tema personalizado injetado via `ThemeProvider`:

* **Ink (`#0f0e13`):** Preto profundo para cabeçalhos e tipografias fortes.
* **Paper (`#f5f3ee`):** Creme suave de fundo para uma estética leve e sofisticada.
* **Accent (`#c8502a`):** Laranja terracota para ações primárias (Novo contato, Excluir).
* **Accent2 (`#4a7c6f`):** Verde escuro sutil para ações secundárias (Editar).

---

## 🔧 Como Executar o Projeto

1. Clone o repositório:
```bash
git clone [https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git](https://github.com/SEU_USUARIO/NOME_DO_REPOSITORIO.git)

```


2. Entre na pasta do projeto:
```bash
cd NOME_DO_REPOSITORIO

```


3. Instale as dependências:
```bash
npm install

```


4. Inicie o servidor de desenvolvimento:
```bash
npm start

```


5. Abra o navegador no endereço indicado (geralmente `http://localhost:5173`).


