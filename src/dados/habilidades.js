import {
  Bot,
  Brain,
  Code2,
  Heart,
  MessageCircle,
  Presentation,
  Sparkles,
  UsersRound,
  Workflow,
} from 'lucide-react'

export const tecnologias = [
  {
    nome: 'React',
    descricao: 'Interfaces e componentes reutilizáveis.',
    arquivo: '/imagens/tecnologias/react.svg',
    cor: '#61DAFB',
  },
  {
    nome: 'Python',
    descricao: 'Programação e lógica computacional.',
    arquivo: '/imagens/tecnologias/python.svg',
    cor: '#FFD343',
  },
  {
    nome: 'HTML5',
    descricao: 'Estruturação de páginas web.',
    arquivo: '/imagens/tecnologias/html5.svg',
    cor: '#E34F26',
  },
  {
    nome: 'CSS3',
    descricao: 'Estilização e responsividade.',
    arquivo: '/imagens/tecnologias/css3.svg',
    cor: '#1572B6',
  },
]

export const ferramentas = [
  {
    nome: 'Lovable',
    descricao: 'Criação e desenvolvimento de protótipos.',
    Icone: Heart,
    cor: '#F56CA6',
  },
  {
    nome: 'n8n',
    descricao: 'Automação de fluxos de trabalho.',
    Icone: Workflow,
    cor: '#EA4B71',
  },
  {
    nome: 'Ferramentas de IA',
    descricao: 'Apoio ao desenvolvimento, aprendizado e produtividade.',
    Icone: Bot,
    cor: '#A3E635',
  },
]

export const areasEmExploracao = [
  { nome: 'Inteligência artificial generativa', Icone: Sparkles },
  { nome: 'Machine Learning', Icone: Brain },
  { nome: 'Large Language Models (LLMs)', Icone: MessageCircle },
  { nome: 'Retrieval-Augmented Generation (RAG)', Icone: Workflow },
  { nome: 'Visão computacional', Icone: Code2 },
  { nome: 'Automações com IA', Icone: Bot },
]

export const habilidadesInterpessoais = [
  {
    nome: 'Liderança',
    descricao: 'Liderança em três projetos acadêmicos.',
    Icone: UsersRound,
  },
  {
    nome: 'Comunicação',
    descricao: 'Comunicação clara e troca de feedbacks.',
    Icone: MessageCircle,
  },
  {
    nome: 'Trabalho em equipe',
    descricao: 'Colaboração no desenvolvimento de soluções.',
    Icone: Heart,
  },
  {
    nome: 'Apresentação de pitches',
    descricao: 'Apresentação de ideias e projetos.',
    Icone: Presentation,
  },
]
