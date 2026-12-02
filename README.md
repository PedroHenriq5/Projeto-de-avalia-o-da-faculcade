# Sistema de Gestão Acadêmica — AV2

Uma aplicação web full stack para gerenciamento acadêmico de **Alunos, Professores e Cursos**. Este projeto foi desenvolvido como trabalho avaliativo (AV2) para as disciplinas de **Back-end Frameworks** e **Front-end Frameworks** do curso de Sistemas de Informação no Centro Universitário 7 de Setembro (UNI7).

## Objetivo do Projeto

O objetivo é desenvolver um sistema acadêmico simplificado, colocando em prática conceitos de desenvolvimento Full Stack, com uma API REST desenvolvida utilizando **Node.js e Express** e uma interface web construída com **React e Next.js**.

A aplicação realiza a comunicação entre Front-end e Back-end para consultar e gerenciar informações acadêmicas.

## Funcionalidades

- **Gerenciamento de Alunos:** Cadastro, consulta, atualização e exclusão de alunos.
- **Gerenciamento de Professores:** Cadastro, consulta, atualização e exclusão de professores.
- **Gerenciamento de Cursos:** Cadastro, consulta, atualização e exclusão de cursos.
- **Integração com API REST:** Comunicação entre Front-end e Back-end por meio de requisições HTTP.
- **Componentização:** Utilização de componentes reutilizáveis para apresentação das informações.
- **Listagem de Dados:** Exibição dos alunos, professores e cursos cadastrados através de cards.

## Tecnologias Utilizadas

- **Node.js e Express:** Desenvolvimento do Back-end e criação das rotas da API REST.
- **React:** Construção da interface e utilização de componentes.
- **Next.js:** Framework utilizado para estruturar e executar o Front-end.
- **JavaScript:** Linguagem utilizada no desenvolvimento da aplicação.
- **CSS:** Estilização da interface utilizando CSS global.
- **Fetch API:** Realização das requisições HTTP entre Front-end e Back-end.
- **CORS:** Permissão para comunicação entre os servidores durante o desenvolvimento.

## Estrutura do Projeto

O projeto está organizado em duas pastas principais:

- **Backend:** Contém a API desenvolvida com Node.js e Express, incluindo as rotas de alunos, professores e cursos.
- **frontend:** Contém a aplicação desenvolvida com Next.js, suas páginas e componentes reutilizáveis.

## Como Executar o Projeto

1. Faça o clone deste repositório:

```bash
git clone https://github.com/PedroHenriq5/Projeto-de-avalia-o-da-faculcade.git
```

2. Entre na pasta principal:

```bash
cd Projeto-de-avalia-o-da-faculcade
```

3. **Inicie o Back-end:** abra um terminal, entre na pasta `Backend` e instale as dependências:

```bash
cd Backend
npm install
```

Em seguida, execute o arquivo principal do servidor para iniciar a API na porta `3000`.

4. **Inicie o Front-end:** abra um segundo terminal, entre na pasta `frontend` e instale as dependências:

```bash
cd frontend
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

5. Acesse o endereço apresentado no terminal para visualizar a aplicação.

## Autor

**Pedro Henrique Ferreira Lima**

Estudante de Sistemas de Informação — Centro Universitário 7 de Setembro (UNI7).