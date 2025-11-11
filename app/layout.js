import './globals.css';
import { Inter, Sora } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const sora = Sora({ subsets: ['latin'], variable: '--font-sora' });

export const metadata = {
  title: 'NovaSocial Agent | Assistant IA pour Facebook',
  description:
    'Automatisez votre présence sur Facebook avec NovaSocial Agent : réponses intelligentes, publications optimisées et conversions instantanées.',
  openGraph: {
    title: 'NovaSocial Agent | Assistant IA pour Facebook',
    description:
      'Engagez, convertissez et fidélisez votre audience Facebook grâce à un agent conversationnel IA personnalisé.',
    url: 'https://agentic-d9487fe2.vercel.app',
    siteName: 'NovaSocial Agent',
    locale: 'fr_FR',
    type: 'website'
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NovaSocial Agent | Assistant IA pour Facebook',
    description:
      'Boostez la portée de votre page Facebook avec un agent IA autonome et multilingue.'
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="fr" className={`${inter.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
