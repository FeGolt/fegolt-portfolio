import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function CardProjeto({ projeto }) {
  return (
    <article className="cartao-projeto">
      <Link
        aria-label={`Conhecer projeto ${projeto.nome}`}
        className={`cartao-projeto__imagem-link${projeto.id === 'seederm' ? ' cartao-projeto__imagem-link--logo' : ''}`}
        to={`/projetos/${projeto.id}`}
      >
        <img
          className={projeto.id === 'seederm' ? 'cartao-projeto__imagem cartao-projeto__imagem--logo' : 'cartao-projeto__imagem'}
          src={projeto.capa}
          alt={projeto.descricaoCapa}
          loading="lazy"
        />
      </Link>
      <div className="cartao-projeto__conteudo">
        <p className="cartao-projeto__numero">{projeto.numero} / PROJETO ACADÊMICO</p>
        <p className="cartao-projeto__evento">{projeto.evento}</p>
        <h2>{projeto.nome}</h2>
        <p className="cartao-projeto__funcao">{projeto.funcao}</p>
        <p className="cartao-projeto__resumo">{projeto.resumo}</p>
        <ul className="cartao-projeto__categorias" aria-label={`Categorias de ${projeto.nome}`}>
          {projeto.categorias.map((categoria) => <li key={categoria}>{categoria}</li>)}
        </ul>
        <Link className="cartao-projeto__link" to={`/projetos/${projeto.id}`}>
          Conhecer projeto <ArrowUpRight aria-hidden="true" size={17} />
        </Link>
      </div>
    </article>
  )
}

export default CardProjeto
