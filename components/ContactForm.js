'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState('idle');

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus('loading');

    await new Promise((resolve) => setTimeout(resolve, 1000));

    const payload = Object.fromEntries(formData.entries());

    console.info('Formulaire démo NovaSocial:', payload);

    setStatus('sent');
    form.reset();
  }

  return (
    <section id="contact" className="section" style={{ display: 'grid', gap: '2rem' }}>
      <div>
        <div className="badge">Prêt à lancer votre agent ?</div>
        <h2 className="section-title">Parlez-nous de votre page Facebook.</h2>
        <p className="section-subtitle">
          Un spécialiste NovaSocial vous recontacte sous 24h pour activer votre période d’essai et vous donner accès au tableau de bord.
        </p>
      </div>

      <div className="card" style={{ display: 'grid', gap: '1.5rem' }}>
        <form onSubmit={handleSubmit}>
          <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
            <label style={{ display: 'grid', gap: '0.5rem' }}>
              <span>Nom complet</span>
              <input name="name" required placeholder="Ex. Marie Dupont" />
            </label>
            <label style={{ display: 'grid', gap: '0.5rem' }}>
              <span>Email professionnel</span>
              <input type="email" name="email" required placeholder="vous@entreprise.com" />
            </label>
          </div>
          <label style={{ display: 'grid', gap: '0.5rem' }}>
            <span>Page Facebook ou URL</span>
            <input name="facebook" required placeholder="https://facebook.com/votrepage" />
          </label>
          <label style={{ display: 'grid', gap: '0.5rem' }}>
            <span>Objectifs prioritaires</span>
            <textarea name="goals" rows="4" placeholder="Décrivez vos besoins : génération de leads, support client, ventes..." />
          </label>
          <button type="submit" disabled={status === 'loading'} style={{ justifyContent: 'center' }}>
            {status === 'loading' ? 'Analyse en cours...' : status === 'sent' ? 'Demande envoyée ✅' : 'Programmer une session stratégique'}
          </button>
        </form>
        <small style={{ color: 'var(--muted)' }}>
          En envoyant ce formulaire vous acceptez notre politique de confidentialité et l’utilisation conforme à la RGPD.
        </small>
      </div>
    </section>
  );
}
