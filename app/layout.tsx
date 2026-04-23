import type { Metadata } from 'next';
import './globals.css';
import MeshBackground from '@/components/MeshBackground';
import Providers from './providers';

export const metadata: Metadata = {
  title: 'GV Academy | Grupo Velas',
  description:
    'Plataforma de ensino do Grupo Velas — Inteligência Artificial aplicada ao dia a dia de trabalho.',
  icons: {
    icon: 'https://www.grupovelas.com.br/wp-content/uploads/2020/02/logotipo-velas.png'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-ink-base text-text-primary font-sans">
        <MeshBackground />
        <Providers>
          <div className="relative z-10 min-h-screen">{children}</div>
        </Providers>
      </body>
    </html>
  );
}
