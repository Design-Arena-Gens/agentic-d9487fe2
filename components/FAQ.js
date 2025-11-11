const faqs = [
  {
    question: 'Comment NovaSocial Agent se connecte-t-il à ma page Facebook ?',
    answer:
      'Nous utilisons l’API Facebook Graph officielle et respectons toutes les politiques Meta. Vous validez les autorisations via un lien sécurisé, puis nous synchronisons votre page et Messenger en quelques minutes.'
  },
  {
    question: 'Puis-je reprendre la main sur une conversation à tout moment ?',
    answer:
      'Oui. Vous recevez une notification dès qu’un prospect est identifié comme stratégique. Vous pouvez basculer la discussion vers un collaborateur humain en un clic depuis le dashboard ou via l’application mobile.'
  },
  {
    question: 'Est-ce compatible avec d’autres outils marketing ?',
    answer:
      'NovaSocial Agent s’intègre avec HubSpot, Salesforce, Pipedrive, Notion, Zapier, Make et vos webhooks personnalisés. Nous pouvons également créer des connecteurs sur mesure.'
  },
  {
    question: 'Comment mesurez-vous les performances ?',
    answer:
      'Un tableau de bord temps réel suit les indicateurs clés : taux de réponse, conversations qualifiées, rendez-vous bookés, ventes générées et impact des publications. Des rapports PDF sont envoyés chaque semaine.'
  }
];

export default function FAQ() {
  return (
    <section id="faq" className="section" style={{ display: 'grid', gap: '2rem' }}>
      <div>
        <div className="badge">Questions fréquentes</div>
        <h2 className="section-title">Toutes les réponses pour adopter un agent IA.</h2>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
        {faqs.map((faq) => (
          <article key={faq.question} className="card" style={{ display: 'grid', gap: '0.75rem' }}>
            <h3 style={{ margin: 0 }}>{faq.question}</h3>
            <p style={{ color: 'var(--muted)' }}>{faq.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
