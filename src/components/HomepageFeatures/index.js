import Heading from '@theme/Heading';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Prestadores perto de você',
    image: '/img/recurso-busca.svg',
    description: (
      <>
        A busca considera os bairros atendidos por cada profissional e mostra
        primeiro quem trabalha na região do contratador.
      </>
    ),
  },
  {
    title: 'Perfil com portfólio',
    image: '/img/recurso-perfil.svg',
    description: (
      <>
        Cada prestador divulga as suas especialidades, a área de atendimento e
        fotos de trabalhos já realizados.
      </>
    ),
  },
  {
    title: 'Orçamento e WhatsApp',
    image: '/img/recurso-contato.svg',
    description: (
      <>
        O contratador solicita um orçamento pela plataforma e combina os detalhes
        diretamente com o profissional pelo WhatsApp.
      </>
    ),
  },
];

function Feature({image, title, description}) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrap}>
        <img className={styles.featureImage} src={useBaseUrl(image)} alt="" />
      </div>
      <Heading as="h3" className={styles.cardTitle}>
        {title}
      </Heading>
      <p className={styles.cardText}>{description}</p>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <Heading as="h2" className={styles.title}>
          O que o Workinhoo faz
        </Heading>
        <div className={styles.grid}>
          {FeatureList.map((props) => (
            <Feature key={props.title} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
