# FeGolt

Portfólio profissional de Luiz Fellipe Goltara Affonso, estudante de Engenharia de Software da Universidade CEUMA, pelo Oxygeni Hub.

O projeto tem objetivos acadêmicos, profissionais e de aprendizado. Os projetos apresentados são acadêmicos e demonstrativos; não representam produtos comerciais finalizados.

## Funcionalidades

- Página inicial com apresentação e tecnologias.
- Páginas Sobre mim, Habilidades, Projetos e Certificados.
- Páginas individuais para ADEQUA, Porto Horizonte e SeeDerm.
- Galeria de imagens dos projetos com ampliação acessível.
- Página 404 personalizada para endereços e projetos inexistentes.
- Cabeçalho e rodapé compartilhados entre as páginas.

## Tecnologias

- React e JavaScript
- Vite
- React Router
- CSS puro
- Lucide React
- SVG
- ESLint

## Estrutura do projeto

```text
public/
  favicon.svg
  imagens/
src/
  componentes/
  dados/
  estilos/
  paginas/
  App.jsx
  main.jsx
```

Os conteúdos dos projetos, habilidades e certificados ficam organizados em `src/dados`.

## Rotas

| Endereço | Conteúdo |
| --- | --- |
| `/` | Início |
| `/sobre-mim` | Sobre mim |
| `/habilidades` | Habilidades |
| `/projetos` | Lista de projetos acadêmicos |
| `/projetos/adequa` | ADEQUA |
| `/projetos/porto-horizonte` | Porto Horizonte |
| `/projetos/seederm` | SeeDerm |
| `/certificados` | Certificados de cursos |
| Outros endereços | Página 404 personalizada |

## Instalação

É necessário ter Node.js e npm instalados. Na pasta do projeto, instale as dependências:

```bash
npm install
```

## Execução local

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite exibirá o endereço local no terminal. Para conferir a versão de produção localmente, gere o build e inicie o preview:

```bash
npm run build
npm run preview
```

## Verificações

Execute o ESLint:

```bash
npm run lint
```

Gere a versão de produção:

```bash
npm run build
```

## Publicação na Vercel

Conecte o repositório do projeto à Vercel e mantenha a raiz do projeto como diretório de implantação. O comando de build é `npm run build` e a pasta de saída do Vite é `dist`. O arquivo `vercel.json` configura o fallback de navegação para a aplicação React Router, preservando a resolução dos arquivos estáticos.

## Autor

Luiz Fellipe Goltara Affonso
