const phases = [
  {
    label: 'Onboarding',
    title: 'Audit express de votre page Facebook',
    detail:
      'Analyse de votre audience, de vos meilleurs contenus et de la tonalité de marque pour calibrer l’agent IA en moins de 48h.',
    duration: 'Jour 1'
  },
  {
    label: 'Personnalisation',
    title: 'Modèles de réponses et scénarios dédiés',
    detail:
      'Paramétrage des scripts, formation sur vos offres et intégration à vos outils CRM, calendrier social et pixel Meta.',
    duration: 'Jour 2-3'
  },
  {
    label: 'Activation',
    title: 'Tests et déploiement progressif',
    detail:
      'Simulation de conversations, réglages de ton et publication pilote. Mise en ligne complète à la fin de la première semaine.',
    duration: 'Jour 4-7'
  }
];

export default function Workflow() {
  return (
    <section id="workflow" className="section" style={{ display: 'grid', gap: '2rem' }}>
      <div>
        <div className="badge">Déploiement rapide</div>
        <h2 className="section-title">Votre agent IA opérationnel en moins d’une semaine.</h2>
        <p className="section-subtitle">
          Notre équipe Customer Success vous accompagne pour cadrer les objectifs, définir les scripts clés et suivre les performances
          via un tableau de bord temps réel.
        </p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        {phases.map((phase) => (
          <article key={phase.label} className="card" style={{ display: 'grid', gap: '0.75rem' }}>
            <span style={{ color: 'var(--primary-accent)', fontWeight: 600 }}>{phase.duration}</span>
            <h3 style={{ margin: 0 }}>{phase.title}</h3>
            <p style={{ color: 'var(--muted)' }}>{phase.detail}</p>
            <span style={{ fontSize: '0.85rem', color: 'rgba(248, 249, 255, 0.6)' }}>{phase.label}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
