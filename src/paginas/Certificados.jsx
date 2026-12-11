import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import Dinossauro from '../componentes/Dinossauro.jsx'
import certificados from '../dados/certificados.js'
import '../estilos/Certificados.css'

function Certificados() {
  const quantidadeCertificados = String(certificados.length).padStart(2, '0')

  return (
    <div className="pagina-certificados">
      <header className="certificados__apresentacao">
        <p className="certificados__identificador">01 / CONTINUOUS LEARNING</p>
        <h1>Sempre aprendendo<span>.</span></h1>
        <p className="certificados__descricao">
          Conhecimentos adquiridos além da sala de aula, através de cursos que
          complementam minha formação.
        </p>
        <p className="certificados__contador">
          <span>{quantidadeCertificados}</span> certificados selecionados
        </p>
      </header>

      <section className="certificados__secao" aria-labelledby="titulo-certificados">
        <div className="certificados__cabecalho-secao">
          <p className="certificados__identificador">01.1 / CERTIFICADOS</p>
          <h2 id="titulo-certificados">Cursos concluídos<span>.</span></h2>
        </div>

        <ol className="lista-certificados">
          {certificados.map((certificado, indice) => (
            <li className="certificado" key={certificado.credencial}>
              <span className="certificado__numero" aria-label={`Certificado ${indice + 1}`}>
                {String(indice + 1).padStart(2, '0')}
              </span>
              <BadgeCheck className="certificado__icone" aria-hidden="true" size={22} strokeWidth={1.5} />
              <div className="certificado__informacoes">
                <h3>{certificado.nome}</h3>
                <p className="certificado__instituicao">{certificado.instituicao}</p>
                <ul className="certificado__detalhes" aria-label="Detalhes do curso">
                  <li>{certificado.plataforma}</li>
                  <li>{certificado.categoria}</li>
                </ul>
              </div>
              <a
                className="certificado__link"
                href={certificado.credencial}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Visualizar certificado</span>
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </li>
          ))}
        </ol>
      </section>

      <footer className="certificados__assinatura">
        <Dinossauro className="certificados__mascote" />
        <p className="certificados__frase">learning never stops_</p>
        <p className="certificados__apoio">O aprendizado é um processo contínuo.</p>
      </footer>
    </div>
  )
}

export default Certificados
