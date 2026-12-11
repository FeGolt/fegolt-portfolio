import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Cabecalho from './componentes/Cabecalho.jsx'
import Rodape from './componentes/Rodape.jsx'
import Certificados from './paginas/Certificados.jsx'
import DetalhesProjeto from './paginas/DetalhesProjeto.jsx'
import Erro404 from './paginas/Erro404.jsx'
import Inicio from './paginas/Inicio.jsx'
import Habilidades from './paginas/Habilidades.jsx'
import Projetos from './paginas/Projetos.jsx'
import SobreMim from './paginas/SobreMim.jsx'
import './estilos/Aplicacao.css'

function App() {
  return (
    <BrowserRouter>
      <div className="aplicacao">
        <Cabecalho />
        <main className="conteudo-principal">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/sobre-mim" element={<SobreMim />} />
            <Route path="/habilidades" element={<Habilidades />} />
            <Route path="/projetos" element={<Projetos />} />
            <Route path="/certificados" element={<Certificados />} />
            <Route path="/projetos/:id" element={<DetalhesProjeto />} />
            <Route path="*" element={<Erro404 />} />
          </Routes>
        </main>
        <Rodape />
      </div>
    </BrowserRouter>
  )
}

export default App
