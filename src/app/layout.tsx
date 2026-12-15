import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'BIACARE | PT Bio Inti Agrindo', description: 'Sistem Pengaduan dan Aspirasi Karyawan PT Bio Inti Agrindo' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="id"><body>{children}</body></html>; }
