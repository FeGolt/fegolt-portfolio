import { Lightbulb } from 'lucide-react'
import {
  areasEmExploracao,
  ferramentas,
  habilidadesInterpessoais,
  tecnologias,
} from '../dados/habilidades.js'
import '../estilos/Habilidades.css'

function Habilidades() {
  return (
    <div className="habilidades">
      <header className="habilidades__apresentacao">
        <p className="habilidades__identificador">01 / TECH STACK</p>
        <h1>Minha caixa de ferramentas<span>.</span></h1>
        <p className="habilidades__introducao">
          Tecnologias, ferramentas e conhecimentos que fazem parte da minha
          jornada como estudante de Engenharia de Software.
        </p>
      </header>

      <section className="habilidades__secao" aria-labelledby="titulo-tecnologias">
        <div className="habilidades__cabecalho-secao">
          <p className="habilidades__identificador">01.1 / DESENVOLVIMENTO</p>
          <h2 id="titulo-tecnologias">Linguagens e tecnologias<span>.</span></h2>
        </div>
        <ul className="tecnologias-habilidades">
          {tecnologias.map(({ nome, descricao, arquivo, cor }) => (
            <li className="tecnologia-habilidade" key={nome} style={{ '--cor-tecnologia': cor }}>
              <img src={arquivo} alt="" width="52" height="52" />
              <h3>{nome}</h3>
              <p>{descricao}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="habilidades__secao" aria-labelledby="titulo-ferramentas">
        <div className="habilidades__cabecalho-secao">
          <p className="habilidades__identificador">01.2 / FERRAMENTAS</p>
          <h2 id="titulo-ferramentas">Ferramentas e automação<span>.</span></h2>
        </div>
        <ul className="ferramentas-habilidades">
          {ferramentas.map(({ nome, descricao, Icone, cor }) => (
            <li className="ferramenta-habilidade" key={nome} style={{ '--cor-ferramenta': cor }}>
              <Icone aria-hidden="true" size={25} strokeWidth={1.6} />
              <div>
                <h3>{nome}</h3>
                <p>{descricao}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="habilidades__nota-icones">
          <Lightbulb aria-hidden="true" size={15} />
          Ícones ilustrativos usados no lugar dos logotipos oficiais de Lovable e n8n.
        </p>
      </section>

      <section className="habilidades__secao exploracao" aria-labelledby="titulo-exploracao">
        <div className="habilidades__cabecalho-secao">
          <p className="habilidades__identificador">01.3 / CURRENTLY EXPLORING</p>
          <h2 id="titulo-exploracao">O que estou explorando<span>.</span></h2>
          <p className="exploracao__descricao">
            Áreas que despertam minha curiosidade e direcionam meus estudos.
          </p>
        </div>
        <p className="exploracao__aviso">
          <Lightbulb aria-hidden="true" size={16} />
          Conhecimentos em exploração e desenvolvimento
        </p>
        <ul className="exploracao__lista">
          {areasEmExploracao.map(({ nome, Icone }) => (
            <li key={nome}>
              <Icone aria-hidden="true" size={19} strokeWidth={1.5} />
              <span>{nome}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="habilidades__secao soft-skills" aria-labelledby="titulo-soft-skills">
        <div className="habilidades__cabecalho-secao">
          <p className="habilidades__identificador">01.4 / SOFT SKILLS</p>
          <h2 id="titulo-soft-skills">Além do código<span>.</span></h2>
        </div>
        <ul className="soft-skills__lista">
          {habilidadesInterpessoais.map(({ nome, descricao, Icone }) => (
            <li key={nome}>
              <Icone aria-hidden="true" size={20} strokeWidth={1.5} />
              <div>
                <h3>{nome}</h3>
                <p>{descricao}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default Habilidades
