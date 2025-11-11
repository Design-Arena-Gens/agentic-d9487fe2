const automations = [
  {
    title: 'Entonnoir automatique Messenger',
    steps: [
      'Qualifie chaque conversation via des questions contextuelles',
      'Attribue un score d’intention en fonction des réponses',
      'Envoie une offre personnalisée ou prend un rendez-vous instantanément'
    ]
  },
  {
    title: 'Détection de signaux d’achat',
    steps: [
      'Analyse les commentaires et réactions en temps réel',
      'Identifie les prospects chauds avec répétition de mots clefs',
      'Transfère la conversation à un humain ou déclenche une offre limitée'
    ]
  },
  {
    title: 'Réactivation des fans inactifs',
    steps: [
      'Segmente automatiquement les abonnés silencieux',
      'Planifie une séquence de messages multi-format',
      'Mesure l’impact et ajuste les relances selon l’engagement'
    ]
  }
];

export default function AutomationShowcase() {
  return (
    <section id="automation" className="section" style={{ display: 'grid', gap: '2rem' }}>
      <div>
        <div className="badge">Automations intelligentes</div>
        <h2 className="section-title">Des scénarios prêts à l’emploi pour accélérer les résultats.</h2>
        <p className="section-subtitle">
          Choisissez un playbook NovaSocial ou construisez vos propres scénarios d’automation. Chaque bloc est optimisé pour respecter
          les règles de Facebook, booster la portée organique et augmenter le panier moyen.
        </p>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {automations.map((automation) => (
          <article key={automation.title} className="card" style={{ display: 'grid', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.25rem' }}>{automation.title}</h3>
            <ul style={{ color: 'var(--muted)', margin: 0, paddingLeft: '1.2rem', display: 'grid', gap: '0.75rem' }}>
              {automation.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
