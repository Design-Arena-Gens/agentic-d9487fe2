const features = [
  {
    title: 'Personnalisation avancée',
    description:
      'Créez des scripts de réponse dynamiques basés sur le profil du visiteur, l’historique des conversations et vos objectifs marketing.',
    metrics: '+92% de satisfaction client'
  },
  {
    title: 'Intégration CRM native',
    description:
      'Synchronisez automatiquement les leads générés sur Facebook avec HubSpot, Pipedrive, Notion ou Airtable et déclenchez vos pipelines.',
    metrics: '3 min pour connecter votre stack'
  },
  {
    title: 'Studio de contenu assisté',
    description:
      'Brainstorming d’idées, rédaction des publications, génération d’assets visuels et planification optimale en quelques minutes.',
    metrics: 'Gagnez 10h par semaine'
  },
  {
    title: 'Veille concurrentielle',
    description:
      'Analyse en continu les pages concurrentes et propose des actions correctives pour rester leader de votre niche.',
    metrics: 'Alertes en temps réel'
  }
];

export default function FeatureGrid() {
  return (
    <section id="fonctionnalites" className="section" style={{ display: 'grid', gap: '2.5rem' }}>
      <div>
        <div className="badge">Pourquoi les marques choisissent NovaSocial Agent</div>
        <h2 className="section-title">Un copilote IA pensé pour la croissance organique et la conversion.</h2>
        <p className="section-subtitle">
          Centralisez vos interactions Facebook, mesurez l’impact des campagnes, relancez automatiquement les prospects et automatisez
          le reporting pour votre équipe marketing.
        </p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
        {features.map((feature) => (
          <article key={feature.title} className="card" style={{ minHeight: '220px' }}>
            <h3 style={{ fontSize: '1.3rem', marginBottom: '0.75rem' }}>{feature.title}</h3>
            <p style={{ color: 'var(--muted)', marginBottom: '1.5rem' }}>{feature.description}</p>
            <span style={{ color: 'var(--primary-accent)', fontWeight: 600 }}>{feature.metrics}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
