import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {
 title: 'CHDPU Akademik litseyi',
 description: 'Chirchiq davlat pedagogika universiteti akademik litseyining rasmiy veb-sayti va ta’lim sifati portali',
 icons: { icon: '/chdpu-logo.svg', shortcut: '/chdpu-logo.svg', apple: '/chdpu-logo.svg' }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="uz"><body>{children}</body></html>; }
