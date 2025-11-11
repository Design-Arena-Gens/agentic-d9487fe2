const highlights = [
  {
    metric: 'x4',
    label: 'Plus de prospects qualifiés',
    description: 'Comparé à une gestion manuelle des messages Facebook.'
  },
  {
    metric: '-70%',
    label: 'Temps de réponse réduit',
    description: 'Vos prospects reçoivent une réponse en moins de 30 secondes 24/7.'
  },
  {
    metric: '+38%',
    label: 'Reach organique moyen',
    description: 'Grâce aux publications générées par notre moteur IA et aux meilleures fenêtres de diffusion.'
  }
];

export default function Highlights() {
  return (
    <section className="section" style={{ display: 'grid', gap: '2rem' }}>
      <div className="card" style={{ display: 'grid', gap: '1.5rem', padding: '2.5rem' }}>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
          {highlights.map((item) => (
            <div key={item.label} style={{ display: 'grid', gap: '0.4rem' }}>
              <span style={{ fontSize: '2.3rem', fontWeight: 700, color: 'var(--primary-accent)' }}>{item.metric}</span>
              <strong>{item.label}</strong>
              <p style={{ color: 'var(--muted)', margin: 0 }}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
