import './globals.css';
import type { Metadata } from 'next';
import RainEffect from './components/RainEffect';

export const metadata: Metadata = {
  title: 'Ezer McEben-Nornormey | Portfolio',
  description: 'Software Engineering graduate portfolio showcasing projects, skills and experience.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased relative">
        <RainEffect />
        <div className="relative z-10">
          {children}
        </div>
      </body>
    </html>
  );
}