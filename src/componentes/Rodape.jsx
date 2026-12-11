import { Mail } from 'lucide-react'
import IconeRede from './IconeRede.jsx'

const linksRodape = [
  { href: 'https://github.com/FeGolt', titulo: 'GitHub', tipo: 'github' },
  {
    href: 'https://www.linkedin.com/in/luiz-fellipe-goltara-affonso-3387b93b0/',
    titulo: 'LinkedIn',
    tipo: 'linkedin',
  },
  {
    href: 'mailto:luizfellipe1208@gmail.com',
    titulo: 'E-mail',
    tipo: 'email',
  },
]

function Rodape() {
  return (
    <footer className="rodape">
      <div className="rodape__conteudo">
        <p className="rodape__copyright">
          © {new Date().getFullYear()} Luiz Fellipe Goltara Affonso
        </p>
        <p className="rodape__assinatura">Still evolving_</p>
        <nav className="rodape__links" aria-label="Links de contato">
          {linksRodape.map(({ href, titulo, tipo }) => (
            <a
              aria-label={titulo}
              className="icone-link"
              href={href}
              key={titulo}
              rel={href.startsWith('http') ? 'noreferrer' : undefined}
              target={href.startsWith('http') ? '_blank' : undefined}
            >
              {tipo === 'email' ? (
                <Mail aria-hidden="true" size={18} strokeWidth={1.7} />
              ) : (
                <IconeRede tipo={tipo} />
              )}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  )
}

export default Rodape
