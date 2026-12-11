import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import GaleriaProjeto from '../componentes/GaleriaProjeto.jsx'
import projetos from '../dados/projetos.js'
import Erro404 from './Erro404.jsx'
import '../estilos/DetalhesProjeto.css'

function DetalhesProjeto() {
  const { id } = useParams()
  const indiceProjeto = projetos.findIndex((projeto) => projeto.id === id)
  const projeto = projetos[indiceProjeto]

  if (!projeto) {
    return <Erro404 />
  }

  const proximoProjeto = projetos[(indiceProjeto + 1) % projetos.length]

  return (
    <article className="detalhe-projeto">
      <Link className="detalhe-projeto__voltar" to="/projetos">
        <ArrowLeft aria-hidden="true" size={17} /> Voltar aos projetos
      </Link>

      <header className="detalhe-projeto__apresentacao">
        <p className="detalhe-projeto__identificador">
          {projeto.numero} / {projeto.evento}
        </p>
        <h1>{projeto.nome}<span>.</span></h1>
        <p className="detalhe-projeto__resumo">{projeto.resumo}</p>
        <p className="detalhe-projeto__funcao">Minha função: {projeto.funcao}</p>
        <ul className="detalhe-projeto__categorias" aria-label="Categorias do projeto">
          {projeto.categorias.map((categoria) => <li key={categoria}>{categoria}</li>)}
        </ul>
      </header>

      <figure className={`detalhe-projeto__capa${projeto.id === 'seederm' ? ' detalhe-projeto__capa--logo' : ''}`}>
        <img src={projeto.capa} alt={projeto.descricaoCapa} />
      </figure>

      <div className="detalhe-projeto__conteudo">
        <section className="detalhe-projeto__secao" aria-labelledby="titulo-contexto">
          <div className="detalhe-projeto__cabecalho-secao">
            <p className="detalhe-projeto__identificador">CONTEXTO</p>
            <h2 id="titulo-contexto">O desafio</h2>
          </div>
          <p>{projeto.contexto}</p>
        </section>

        <section className="detalhe-projeto__secao" aria-labelledby="titulo-solucao">
          <div className="detalhe-projeto__cabecalho-secao">
            <p className="detalhe-projeto__identificador">PROPOSTA</p>
            <h2 id="titulo-solucao">Solução proposta</h2>
          </div>
          <div>
            <p>{projeto.solucao}</p>
            {projeto.niveis.length > 0 && (
              <ul className="detalhe-projeto__lista">
                {projeto.niveis.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
          </div>
        </section>

        <section className="detalhe-projeto__secao" aria-labelledby="titulo-contribuicao">
          <div className="detalhe-projeto__cabecalho-secao">
            <p className="detalhe-projeto__identificador">MINHA PARTICIPAÇÃO</p>
            <h2 id="titulo-contribuicao">Minha contribuição</h2>
          </div>
          <p>{projeto.contribuicao}</p>
        </section>

        <section className="detalhe-projeto__secao" aria-labelledby="titulo-caracteristicas">
          <div className="detalhe-projeto__cabecalho-secao">
            <p className="detalhe-projeto__identificador">EM DESTAQUE</p>
            <h2 id="titulo-caracteristicas">Características</h2>
          </div>
          <ul className="detalhe-projeto__lista">
            {projeto.caracteristicas.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="detalhe-projeto__secao" aria-labelledby="titulo-ferramentas-projeto">
          <div className="detalhe-projeto__cabecalho-secao">
            <p className="detalhe-projeto__identificador">FERRAMENTAS</p>
            <h2 id="titulo-ferramentas-projeto">Utilizadas</h2>
          </div>
          <ul className="detalhe-projeto__ferramentas">
            {projeto.ferramentas.map((ferramenta) => <li key={ferramenta}>{ferramenta}</li>)}
          </ul>
        </section>
      </div>

      {projeto.aviso && (
        <aside className="detalhe-projeto__aviso">
          <ExternalLink aria-hidden="true" size={18} />
          <p>{projeto.aviso}</p>
        </aside>
      )}

      <GaleriaProjeto imagens={projeto.imagens} nomeProjeto={projeto.nome} />

      <nav className="detalhe-projeto__proximo" aria-label="Navegação entre projetos">
        <span>PRÓXIMO PROJETO</span>
        <Link to={`/projetos/${proximoProjeto.id}`}>
          {proximoProjeto.nome} <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </nav>
    </article>
  )
}

export default DetalhesProjeto
