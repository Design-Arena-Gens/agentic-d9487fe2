const plans = [
  {
    title: 'Starter',
    price: '290€',
    period: 'par mois',
    description: 'Pour les petites équipes qui souhaitent automatiser leur page Facebook.',
    features: [
      'Agent IA personnalisé (1 page Facebook)',
      '50 conversations intelligentes / jour',
      'Calendrier éditorial généré chaque semaine',
      'Rapport de performance mensuel'
    ]
  },
  {
    title: 'Scale',
    price: '590€',
    period: 'par mois',
    highlighted: true,
    description: 'Tout pour convertir vos prospects à grande échelle avec plusieurs pages.',
    features: [
      '3 pages Facebook connectées',
      'Réponses illimitées + traduction instantanée',
      'Playbooks d’automation avancés',
      'Dashboard en temps réel + export CRM'
    ]
  },
  {
    title: 'Enterprise',
    price: 'Sur-mesure',
    period: '',
    description: 'Pour les groupes multi-marques qui veulent intégrer NovaSocial à leur écosystème data.',
    features: [
      'Support prioritaire 24/7',
      'Gestionnaire Customer Success dédié',
      'Garanties SLA et conformité RGPD avancée',
      'Connecteurs data warehouse (BigQuery, Snowflake, Redshift)'
    ]
  }
];

export default function Pricing() {
  return (
    <section id="tarifs" className="section" style={{ display: 'grid', gap: '2.5rem' }}>
      <div>
        <div className="badge">Tarification claire</div>
        <h2 className="section-title">Choisissez un plan qui suit votre croissance.</h2>
        <p className="section-subtitle">Sans frais cachés. Annulation possible à tout moment après la période d’essai de 14 jours.</p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {plans.map((plan) => (
          <article
            key={plan.title}
            className="card"
            style={{
              display: 'grid',
              gap: '1.25rem',
              border: plan.highlighted ? '1px solid rgba(249, 115, 22, 0.55)' : undefined,
              boxShadow: plan.highlighted ? '0 20px 65px rgba(249, 115, 22, 0.25)' : undefined
            }}
          >
            <div>
              <h3 style={{ margin: 0 }}>{plan.title}</h3>
              <p style={{ color: 'var(--muted)', marginTop: '0.5rem' }}>{plan.description}</p>
            </div>
            <div>
              <span style={{ fontSize: '2rem', fontWeight: 700 }}>{plan.price}</span>
              {plan.period && <span style={{ color: 'var(--muted)', marginLeft: '0.25rem' }}>/ {plan.period}</span>}
            </div>
            <ul style={{ margin: 0, paddingLeft: '1.1rem', display: 'grid', gap: '0.75rem', color: 'var(--muted)' }}>
              {plan.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
            <a
              href="#contact"
              className="button"
              style={{
                justifyContent: 'center',
                background: plan.highlighted
                  ? 'linear-gradient(120deg, var(--secondary), var(--primary))'
                  : 'linear-gradient(120deg, rgba(129, 140, 248, 0.6), rgba(129, 140, 248, 0.85))'
              }}
            >
              Démarrer maintenant
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
