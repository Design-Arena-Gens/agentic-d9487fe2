import Link from 'next/link';

export default function Hero() {
  return (
    <section className="section" style={{ paddingTop: '4rem' }}>
      <div className="badge">Agent IA Facebook tout-en-un</div>
      <h1
        style={{
          fontSize: 'clamp(3rem, 6vw, 4.5rem)',
          margin: '1.5rem 0',
          lineHeight: 1.05,
          fontWeight: 700
        }}
      >
        Transformez votre page Facebook en machine à conversions grâce à l&apos;IA.
      </h1>
      <p className="section-subtitle" style={{ fontSize: '1.1rem' }}>
        NovaSocial Agent répond instantanément à vos prospects, personnalise chaque échange, publie du contenu engageant et
        déclenche vos séquences marketing au bon moment. Conçu pour les marques francophones ambitieuses.
      </p>
      <div className="flex-row" style={{ marginTop: '2.5rem', alignItems: 'center' }}>
        <Link href="#contact" className="button">
          Activer mon agent IA
          <span style={{ fontSize: '1.5rem' }}>→</span>
        </Link>
        <a href="#fonctionnalites" style={{ color: 'var(--muted)', fontWeight: 500 }}>
          Voir les fonctionnalités
        </a>
      </div>

      <div
        className="card"
        style={{
          marginTop: '3.5rem',
          display: 'grid',
          gap: '2rem',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))'
        }}
      >
        {[{
          title: 'Réponses instantanées',
          copy: 'Analyse du message, compréhension des intentions et réponses alignées sur votre ton de marque en moins d’une seconde.'
        },
        {
          title: 'Calendrier éditorial intelligent',
          copy: 'Générez et programmez vos publications optimisées pour Facebook avec images, hashtags et accroches virales.'
        },
        {
          title: 'Conversations multicanales',
          copy: 'Continue la discussion sur Messenger, WhatsApp ou email pour convertir à chaud vos prospects et réduire le délai de réponse.'
        }].map((item) => (
          <div key={item.title}>
            <h3 style={{ margin: '0 0 0.8rem', fontSize: '1.2rem' }}>{item.title}</h3>
            <p style={{ color: 'var(--muted)' }}>{item.copy}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
