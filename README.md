?# FeGolt

Portfólio profissional e currículo digital de Luiz Fellipe Goltara Affonso, estudante de Engenharia de Software da Universidade CEUMA, pelo Oxygeni Hub. O projeto tem objetivos acadêmicos, profissionais e de aprendizado. Os projetos apresentados são acadêmicos e demonstrativos; não representam produtos comerciais finalizados.

## Acesso ao portfólio publicado

**[Acessar o portfólio FeGolt](https://fegolt-portfolio.vercel.app)**

Repositório: [github.com/FeGolt/fegolt-portfolio](https://github.com/FeGolt/fegolt-portfolio).

## Demonstração visual

### Versão desktop

**Início**

![Página inicial do FeGolt em desktop](docs/imagens/inicio-desktop.png)

**Habilidades**

![Página de habilidades do FeGolt em desktop](docs/imagens/habilidades-desktop.png)

**Projetos**

![Página de projetos do FeGolt em desktop](docs/imagens/projetos-desktop.png)

### Versão mobile

**Habilidades**

![Página de habilidades do FeGolt em dispositivo móvel](docs/imagens/inicio-mobile.png)

## Funcionalidades

- Página inicial com apresentação e tecnologias.
- Páginas Sobre mim, Habilidades, Projetos e Certificados.
- Páginas individuais para os projetos acadêmicos ADEQUA, Porto Horizonte e SeeDerm.
- Galeria de imagens dos projetos com ampliação acessível.
- Página 404 personalizada para endereços e projetos inexistentes.
- Cabeçalho e rodapé compartilhados entre as páginas.

## Tecnologias utilizadas

- React, JavaScript e JSX.
- CSS.
- Vite.
- React Router.
- Lucide React.
- SVG.
- ESLint.
- Git e GitHub para versionamento e hospedagem do repositório.
- Vercel para publicação.

## Estrutura do projeto

```text
.
├── docs/
│   └── imagens/          # Capturas de tela para esta documentação
├── public/
│   ├── favicon.svg
│   └── imagens/
├── src/
│   ├── componentes/
│   ├── dados/
│   ├── estilos/
│   ├── paginas/
│   ├── App.jsx
│   └── main.jsx
├── eslint.config.js
├── index.html
├── package.json
├── vercel.json
└── vite.config.js
```

Os conteúdos dos projetos, habilidades e certificados ficam organizados em `src/dados`.

## Rotas disponíveis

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

## Instalação e execução local

É necessário ter Node.js e npm instalados. Clone o repositório, acesse a pasta do projeto e instale as dependências:

```bash
git clone https://github.com/FeGolt/fegolt-portfolio.git
cd fegolt-portfolio
npm install
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O Vite exibirá o endereço local no terminal. Para gerar e visualizar localmente a versão de produção:

```bash
npm run build
npm run preview
```

## Verificações de qualidade

Execute o ESLint para verificar o código:

```bash
npm run lint
```

Gere a versão de produção para verificar o build:

```bash
npm run build
```

## Publicação na Vercel

O projeto está publicado em [fegolt-portfolio.vercel.app](https://fegolt-portfolio.vercel.app). Para publicar uma atualização, conecte o repositório à Vercel e mantenha a raiz do projeto como diretório de implantação. O comando de build é `npm run build`, e a pasta de saída do Vite é `dist`. O arquivo `vercel.json` configura o fallback de navegação da aplicação React Router, preservando a resolução dos arquivos estáticos.

## Reflexão acadêmica

**Qual o impacto de ter um projeto documentado e publicado no seu portfólio como desenvolvedor?**

Ter um projeto documentado e publicado no meu portfólio permite demonstrar, na prática, os conhecimentos adquiridos durante minha formação acadêmica. Além de apresentar minhas habilidades técnicas, o FeGolt demonstra minha capacidade de organizar um projeto, desenvolver interfaces responsivas, utilizar ferramentas de versionamento e disponibilizar uma aplicação na internet.

**Por que o README é a primeira coisa que um recrutador lê?**

O README é um dos primeiros contatos de um recrutador com o projeto, pois permite compreender rapidamente seu objetivo, suas funcionalidades, as tecnologias utilizadas e sua organização. Uma documentação clara também facilita a manutenção do código e demonstra preocupação com a comunicação técnica e a qualidade do desenvolvimento.

## Autor

**Luiz Fellipe Goltara Affonso**
Estudante de Engenharia de Software da Universidade CEUMA, pelo Oxygeni Hub.
