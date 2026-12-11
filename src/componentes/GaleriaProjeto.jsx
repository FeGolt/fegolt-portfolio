import { useEffect, useRef, useState } from 'react'
import { X } from 'lucide-react'

function GaleriaProjeto({ imagens, nomeProjeto }) {
  const [imagemSelecionada, setImagemSelecionada] = useState(null)
  const dialogoRef = useRef(null)
  const botaoFecharRef = useRef(null)
  const botaoOrigemRef = useRef(null)

  useEffect(() => {
    if (!imagemSelecionada) return undefined

    dialogoRef.current?.focus()
    const rolagemAnterior = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function lidarComTeclado(evento) {
      if (evento.key === 'Escape') {
        setImagemSelecionada(null)
      }

      if (evento.key === 'Tab') {
        evento.preventDefault()
        botaoFecharRef.current?.focus()
      }
    }

    document.addEventListener('keydown', lidarComTeclado)

    return () => {
      document.removeEventListener('keydown', lidarComTeclado)
      document.body.style.overflow = rolagemAnterior
      botaoOrigemRef.current?.focus()
    }
  }, [imagemSelecionada])

  if (imagens.length === 0) return null

  return (
    <section className="galeria-projeto" aria-labelledby="titulo-galeria">
      <div className="detalhe-projeto__cabecalho-secao">
        <p className="detalhe-projeto__identificador">VISUAL DO PROJETO</p>
        <h2 id="titulo-galeria">Galeria</h2>
      </div>
      <div className="galeria-projeto__imagens">
        {imagens.map((imagem, indice) => (
          <button
            aria-label={`Ampliar imagem ${indice + 1}: ${imagem.alt}`}
            className="galeria-projeto__item"
            key={imagem.src}
            onClick={(evento) => {
              botaoOrigemRef.current = evento.currentTarget
              setImagemSelecionada(imagem)
            }}
            type="button"
          >
            <img src={imagem.src} alt={imagem.alt} loading="lazy" />
          </button>
        ))}
      </div>

      {imagemSelecionada && (
        <div
          className="galeria-projeto__fundo"
          onMouseDown={(evento) => {
            if (evento.target === evento.currentTarget) setImagemSelecionada(null)
          }}
        >
          <div
            aria-label={`Imagem ampliada: ${nomeProjeto}`}
            aria-modal="true"
            className="galeria-projeto__dialogo"
            ref={dialogoRef}
            role="dialog"
            tabIndex={-1}
          >
            <button
              aria-label="Fechar imagem ampliada"
              className="galeria-projeto__fechar"
              onClick={() => setImagemSelecionada(null)}
              ref={botaoFecharRef}
              type="button"
            >
              <X aria-hidden="true" size={22} />
            </button>
            <figure>
              <img src={imagemSelecionada.src} alt={imagemSelecionada.alt} />
              <figcaption>{imagemSelecionada.alt}</figcaption>
            </figure>
          </div>
        </div>
      )}
    </section>
  )
}

export default GaleriaProjeto
