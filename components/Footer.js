export default function Footer() {
  return (
    <footer>
      <div className="section" style={{ display: 'grid', gap: '1rem' }}>
        <strong>NovaSocial Agent</strong>
        <div style={{ color: 'var(--muted)' }}>
          © {new Date().getFullYear()} NovaSocial. Assistant IA dédié aux pages Facebook. Tous droits réservés.
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', fontSize: '0.95rem' }}>
          <a href="#contact">Contact</a>
          <a href="#">Politique de confidentialité</a>
          <a href="#">Conditions d’utilisation</a>
        </div>
      </div>
    </footer>
  );
}
