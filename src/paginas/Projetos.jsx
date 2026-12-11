import CardProjeto from '../componentes/CardProjeto.jsx'
import projetos from '../dados/projetos.js'
import '../estilos/Projetos.css'

function Projetos() {
  return (
    <div className="pagina-projetos">
      <header className="projetos__apresentacao">
        <p className="projetos__identificador">01 / SELECTED WORK</p>
        <h1>Ideias que ganharam forma<span>.</span></h1>
        <p>
          Projetos acadêmicos que marcaram minha trajetória, unindo tecnologia,
          colaboração e resolução de problemas.
        </p>
      </header>

      <section className="projetos__lista" aria-label="Projetos acadêmicos selecionados">
        {projetos.map((projeto) => <CardProjeto key={projeto.id} projeto={projeto} />)}
      </section>
    </div>
  )
}

export default Projetos
