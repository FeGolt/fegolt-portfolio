import { ArrowDownRight, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import Dinossauro from '../componentes/Dinossauro.jsx'
import '../estilos/Inicio.css'

const tecnologias = [
  { nome: 'React', arquivo: '/imagens/tecnologias/react.svg' },
  { nome: 'Python', arquivo: '/imagens/tecnologias/python.svg' },
  { nome: 'HTML5', arquivo: '/imagens/tecnologias/html5.svg' },
  { nome: 'CSS3', arquivo: '/imagens/tecnologias/css3.svg' },
]

function Inicio() {
  return (
    <div className="inicio">
      <section className="apresentacao" aria-labelledby="titulo-inicio">
        <div className="apresentacao__texto">
          <p className="apresentacao__disponibilidade">
            <span aria-hidden="true" /> DISPONÍVEL PARA ESTÁGIO
          </p>
          <p className="apresentacao__saudacao">Olá, mundo! Eu sou</p>
          <h1 className="apresentacao__nome" id="titulo-inicio">
            Luiz Fellipe Goltara Affonso<span>.</span>
          </h1>
          <h2 className="apresentacao__formacao">
            Estudante de Engenharia de Software
          </h2>
          <p className="apresentacao__descricao">
            Explorando tecnologia, inteligência artificial e novas possibilidades
            através do código.
          </p>
          <p className="apresentacao__localizacao">
            <MapPin aria-hidden="true" size={16} strokeWidth={1.7} />
            São Luís, Maranhão — Brasil
          </p>
          <div className="apresentacao__acoes">
            <Link className="botao botao--principal" to="/projetos">
              Meus projetos <ArrowDownRight aria-hidden="true" size={17} />
            </Link>
            <Link className="botao botao--secundario" to="/habilidades">
              Minhas habilidades
            </Link>
          </div>
        </div>

        <div className="apresentacao__mascote">
          <Dinossauro className="dinossauro" />
          <div className="mascote__chao" aria-hidden="true" />
          <p>curious by nature_</p>
        </div>
      </section>

      <section className="tecnologias" aria-labelledby="titulo-tecnologias">
        <div className="tecnologias__cabecalho">
          <div>
            <p className="secao__identificador">01 / TECH STACK</p>
            <h2 id="titulo-tecnologias">Tecnologias que utilizo.</h2>
            <p className="tecnologias__descricao">
              Minha caixa de ferramentas em constante evolução.
            </p>
          </div>
          <Link className="tecnologias__link" to="/habilidades">
            Explorar todas as habilidades
            <ArrowDownRight aria-hidden="true" size={17} />
          </Link>
        </div>

        <ul className="tecnologias__lista" aria-label="Tecnologias">
          {tecnologias.map(({ nome, arquivo }) => (
            <li className="tecnologia" key={nome}>
              <img src={arquivo} alt="" width="44" height="44" />
              <span>{nome}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Inicio
