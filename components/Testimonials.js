const testimonials = [
  {
    name: 'Léa Fournier',
    role: 'Responsable Communication, Maison Aurore',
    quote:
      'En trois semaines, NovaSocial Agent a doublé le volume de conversations qualifiées sur Messenger tout en divisant par 4 notre temps de réponse. Nos campagnes de lancement sont devenues beaucoup plus fluides.'
  },
  {
    name: 'Tarik Benali',
    role: 'CEO, FitClub Paris',
    quote:
      'Les relances automatisées et la prise de rendez-vous directe dans Messenger nous ont permis de remplir notre planning sur 30 jours. L’agent garde la même énergie que nos coachs.'
  },
  {
    name: 'Anna Ribeiro',
    role: 'Growth Manager, Studio Lume',
    quote:
      'Nous avons enfin une vision claire des conversations Facebook et de leur contribution au chiffre d’affaires. Les dashboards sont précieux pour reportings C-level.'
  }
];

export default function Testimonials() {
  return (
    <section className="section" style={{ display: 'grid', gap: '2rem' }}>
      <div>
        <div className="badge">Ils utilisent déjà NovaSocial</div>
        <h2 className="section-title">Des équipes marketing qui reprennent le contrôle sur Facebook.</h2>
      </div>

      <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
        {testimonials.map((testimonial) => (
          <article key={testimonial.name} className="card" style={{ display: 'grid', gap: '1.2rem' }}>
            <p style={{ color: 'var(--muted)' }}>“{testimonial.quote}”</p>
            <div>
              <strong>{testimonial.name}</strong>
              <div style={{ color: 'rgba(248, 249, 255, 0.55)', fontSize: '0.95rem' }}>{testimonial.role}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
