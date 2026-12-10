import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import HomepageFeatures from '@site/src/components/HomepageFeatures';

import styles from './index.module.css';

const sections = [
  {
    title: 'Guia do Usuário',
    description:
      'Criar uma conta, encontrar prestadores e solicitar orçamentos.',
    to: '/docs/guia-do-usuario/primeiros-passos',
  },
  {
    title: 'Especificação do sistema',
    description:
      'Requisitos, casos de uso do processo de orçamento e diagramas UML.',
    to: '/docs/especificacao-do-projeto',
  },
  {
    title: 'Arquitetura',
    description:
      'Pacotes, classes, padrão MVC, modelo de dados e API REST.',
    to: '/docs/arquitetura',
  },
  {
    title: 'Instalação',
    description: 'Como executar a API e o front-end na sua máquina.',
    to: '/docs/guia-do-usuario/instalacao',
  },
];

function HomepageHeader() {
  return (
    <header className={styles.heroWrap}>
      <div className="container">
        <div className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>Documentação</p>
            <Heading as="h1" className={styles.heroTitle}>
              Tudo sobre o <span>Workinhoo</span>, do cadastro ao código
            </Heading>
            <p className={styles.heroSubtitle}>
              Guia do usuário, especificação e documentação técnica do
              marketplace que aproxima quem precisa de um serviço dos
              profissionais da própria região.
            </p>
            <div className={styles.buttons}>
              <Link className={styles.buttonPrimary} to="/docs/intro">
                Ler a documentação
              </Link>
              <Link
                className={styles.buttonGhost}
                to="/docs/especificacao-do-projeto">
                Especificação do sistema
              </Link>
            </div>
          </div>
          <img
            className={styles.heroImage}
            src={useBaseUrl('/img/ilustracao-aperto-de-maos.svg')}
            alt=""
            width="450"
            height="504"
          />
        </div>
      </div>
    </header>
  );
}

function Sections() {
  return (
    <section className={styles.sections}>
      <div className="container">
        <Heading as="h2" className={styles.sectionTitle}>
          Por onde começar
        </Heading>
        <div className={styles.sectionGrid}>
          {sections.map((item) => (
            <Link key={item.to} to={item.to} className={styles.sectionCard}>
              <span className={styles.sectionCardTitle}>{item.title}</span>
              <span className={styles.sectionCardText}>{item.description}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <Layout
      title="Início"
      description="Guia do usuário, especificação e documentação técnica do Workinhoo, marketplace de trabalhos informais.">
      <HomepageHeader />
      <main>
        <Sections />
        <HomepageFeatures />
      </main>
    </Layout>
  );
}
