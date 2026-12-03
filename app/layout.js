import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import AuthProvider from '@/components/AuthProvider';
import Nav from '@/components/Nav';

const font = Plus_Jakarta_Sans({ subsets: ['latin'], weight: ['400', '500', '700', '800'] });

export const metadata = {
  title: 'TibaBook – Book a doctor',
  description: 'Find a doctor and book a clinic appointment in minutes.',
  icons: { icon: '/logo.jpg' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={font.className}>
        <AuthProvider>
          <Nav />
          <main>{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
