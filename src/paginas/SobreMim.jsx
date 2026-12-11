import { ArrowUpRight, GraduationCap, MapPin } from 'lucide-react'
import Dinossauro from '../componentes/Dinossauro.jsx'
import certificados from '../dados/certificados.js'
import '../estilos/SobreMim.css'

const indicadores = [
  { numero: '03', descricao: 'Projetos acadêmicos' },
  { numero: '03', descricao: 'Experiências de liderança' },
  {
    numero: String(certificados.length).padStart(2, '0'),
    descricao: 'Certificados de cursos',
  },
]

const areasInteresse = [
  'Inteligência artificial generativa',
  'Machine Learning',
  'Large Language Models (LLMs)',
  'Retrieval-Augmented Generation (RAG)',
  'Automações com IA',
]

const contatos = [
  {
    nome: 'E-mail',
    endereco: 'luizfellipe1208@gmail.com',
    href: 'mailto:luizfellipe1208@gmail.com',
  },
  { nome: 'GitHub', endereco: 'FeGolt', href: 'https://github.com/FeGolt' },
  {
    nome: 'LinkedIn',
    endereco: 'Luiz Fellipe Goltara Affonso',
    href: 'https://www.linkedin.com/in/luiz-fellipe-goltara-affonso-3387b93b0/',
  },
]

function SobreMim() {
  return (
    <div className="sobre-mim">
      <section className="sobre-apresentacao" aria-labelledby="titulo-sobre">
        <div className="sobre-apresentacao__texto">
          <p className="sobre-identificador">01 / QUEM SOU EU</p>
          <h1 className="sobre-titulo" id="titulo-sobre">
            Aprender. Criar. Evoluir<span>.</span>
          </h1>
          <div className="sobre-biografia">
            <p>
              Olá! Sou Luiz Fellipe Goltara Affonso, estudante de Engenharia de
              Software pela Universidade CEUMA, em São Luís, Maranhão.
            </p>
            <p>
              Minha curiosidade pela tecnologia me motiva a explorar novas
              ferramentas, desenvolver soluções e entender como a inteligência
              artificial pode transformar ideias em projetos reais.
            </p>
            <p>
              Durante minha trajetória acadêmica, tive a oportunidade de liderar
              três projetos, atuando na gestão, no desenvolvimento de protótipos
              e na ideação de soluções.
            </p>
          </div>
        </div>

        <div className="sobre-apresentacao__mascote">
          <Dinossauro className="sobre-dinossauro" />
          <div className="sobre-mascote__chao" aria-hidden="true" />
          <p>always learning_</p>
        </div>
      </section>

      <section className="trajetoria" aria-label="Indicadores da trajetória acadêmica">
        {indicadores.map(({ numero, descricao }) => (
          <div className="trajetoria__item" key={descricao}>
            <span className="trajetoria__numero">{numero}</span>
            <p>{descricao}</p>
          </div>
        ))}
      </section>

      <section className="sobre-formacao" aria-labelledby="titulo-formacao">
        <div className="sobre-secao__cabecalho">
          <p className="sobre-identificador">02 / FORMAÇÃO ACADÊMICA</p>
          <h2 className="sobre-titulo" id="titulo-formacao">
            Minha formação<span>.</span>
          </h2>
        </div>

        <div className="formacao">
          <div className="formacao__icone" aria-hidden="true">
            <GraduationCap size={24} strokeWidth={1.5} />
          </div>
          <div className="formacao__principal">
            <h3>Engenharia de Software</h3>
            <p>Universidade CEUMA <span>·</span> Oxygeni Hub</p>
          </div>
          <dl className="formacao__detalhes">
            <div>
              <dt>Semestre atual</dt>
              <dd>2º semestre</dd>
            </div>
            <div>
              <dt>Status</dt>
              <dd>Cursando</dd>
            </div>
            <div>
              <dt>Conclusão prevista</dt>
              <dd>Final de 2029</dd>
            </div>
            <div>
              <dt>Localização</dt>
              <dd><MapPin size={14} aria-hidden="true" /> São Luís, Maranhão</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="sobre-objetivos" aria-labelledby="titulo-objetivos">
        <div className="sobre-secao__cabecalho">
          <p className="sobre-identificador">03 / PRÓXIMOS PASSOS</p>
          <h2 className="sobre-titulo" id="titulo-objetivos">
            Onde quero chegar<span>.</span>
          </h2>
        </div>
        <p className="objetivos__texto">
          Busco minha primeira oportunidade profissional na área de tecnologia,
          com interesse especial no desenvolvimento de soluções utilizando
          inteligência artificial e automação.
        </p>
        <div className="interesses">
          <h3>Áreas de interesse e aprendizado</h3>
          <ul>
            {areasInteresse.map((area) => <li key={area}>{area}</li>)}
          </ul>
        </div>
      </section>

      <section className="sobre-contato" aria-labelledby="titulo-contato">
        <div className="contato__introducao">
          <h2 id="titulo-contato">Vamos construir algo juntos<span>?</span></h2>
          <p>
            Estou aberto a oportunidades de estágio, novos projetos e conexões
            na área de tecnologia.
          </p>
        </div>
        <ul className="contato__lista" aria-label="Formas de contato">
          {contatos.map(({ nome, endereco, href }) => (
            <li key={nome}>
              <a href={href} rel={href.startsWith('http') ? 'noreferrer' : undefined}>
                <span>{nome}</span>
                <span className="contato__endereco">{endereco}</span>
                <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

export default SobreMim
