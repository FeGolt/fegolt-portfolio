import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import Dinossauro from '../componentes/Dinossauro.jsx'
import '../estilos/Erro404.css'

function Erro404() {
  return (
    <div className="pagina-erro404">
      <div className="erro404__conteudo">
        <div
          className="erro404__cenario"
          role="group"
          aria-label="Braquiossauro confuso em cenário pré-histórico"
        >
          <span className="erro404__lua" aria-hidden="true" />
          <span className="erro404__numero" aria-hidden="true">404</span>
          <span className="erro404__interrogacao" aria-hidden="true">?</span>
          <Dinossauro className="erro404__dinossauro" confuso />
          <span className="erro404__pedra erro404__pedra--um" aria-hidden="true" />
          <span className="erro404__pedra erro404__pedra--dois" aria-hidden="true" />
          <span className="erro404__pedra erro404__pedra--tres" aria-hidden="true" />
          <span className="erro404__chao" aria-hidden="true" />
        </div>

        <p className="erro404__codigo">ERROR_404 // SPECIES NOT FOUND</p>
        <h1>Essa página foi extinta<span>.</span></h1>
        <p className="erro404__descricao">
          Há milhões de anos, os dinossauros desapareceram. Pelo visto, essa
          página também.
        </p>
        <Link className="erro404__botao" to="/">
          <ArrowLeft aria-hidden="true" size={17} />
          Voltar à civilização
        </Link>
      </div>
    </div>
  )
}

export default Erro404
