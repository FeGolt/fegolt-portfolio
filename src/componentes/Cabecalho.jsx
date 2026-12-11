import { NavLink } from 'react-router-dom'
import IconeRede from './IconeRede.jsx'

const linksNavegacao = [
  { caminho: '/', titulo: 'Início' },
  { caminho: '/sobre-mim', titulo: 'Sobre mim' },
  { caminho: '/habilidades', titulo: 'Habilidades' },
  { caminho: '/projetos', titulo: 'Projetos' },
  { caminho: '/certificados', titulo: 'Certificados' },
]

const redesSociais = [
  { href: 'https://github.com/FeGolt', titulo: 'GitHub', tipo: 'github' },
  {
    href: 'https://www.linkedin.com/in/luiz-fellipe-goltara-affonso-3387b93b0/',
    titulo: 'LinkedIn',
    tipo: 'linkedin',
  },
]

function Cabecalho() {
  return (
    <header className="cabecalho">
      <div className="cabecalho__conteudo">
        <NavLink className="marca" to="/" aria-label="FeGolt, página inicial">
          fegolt<span className="marca__ponto">.</span>
        </NavLink>

        <nav className="navegacao" aria-label="Navegação principal">
          {linksNavegacao.map(({ caminho, titulo }) => (
            <NavLink
              className={({ isActive }) =>
                `navegacao__link${isActive ? ' navegacao__link--ativo' : ''}`
              }
              end={caminho === '/'}
              key={caminho}
              to={caminho}
            >
              {titulo}
            </NavLink>
          ))}
        </nav>

        <div className="cabecalho__redes" aria-label="Redes sociais">
          {redesSociais.map(({ href, titulo, tipo }) => (
            <a
              aria-label={titulo}
              className="icone-link"
              href={href}
              key={titulo}
              rel="noreferrer"
              target="_blank"
            >
              <IconeRede tipo={tipo} />
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}

export default Cabecalho
