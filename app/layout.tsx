import type { Metadata } from 'next';
import './globals.css';
import { Providers } from './providers';

export const metadata: Metadata = {
  title: 'Lankesskumar | Electrical Engineer',
  description: 'Certified Electrical & Electronics Technician — Charge Man A0',
};


export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href={`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 680 680"><circle cx="340" cy="340" r="300" fill="#080b0e" stroke="#f59e0b" stroke-width="2"/><circle cx="340" cy="340" r="290" fill="none" stroke="#f59e0b" stroke-width="0.8" stroke-dasharray="6 8" opacity="0.4"/><rect x="218" y="195" width="72" height="310" rx="4" fill="#f59e0b"/><rect x="218" y="433" width="244" height="72" rx="4" fill="#f59e0b"/><rect x="218" y="195" width="6" height="310" rx="2" fill="#22c55e" opacity="0.7"/><rect x="218" y="433" width="244" height="6" rx="2" fill="#22c55e" opacity="0.7"/><circle cx="254" cy="469" r="10" fill="#080b0e"/><circle cx="254" cy="469" r="7" fill="#22c55e" opacity="0.9"/><circle cx="254" cy="469" r="3.5" fill="#f59e0b"/><line x1="340" y1="80" x2="340" y2="160" stroke="#f59e0b" stroke-width="1.2" opacity="0.35"/><circle cx="340" cy="80" r="4" fill="#f59e0b" opacity="0.5"/><line x1="600" y1="340" x2="520" y2="340" stroke="#f59e0b" stroke-width="1.2" opacity="0.35"/><circle cx="600" cy="340" r="4" fill="#f59e0b" opacity="0.5"/><path d="M 340 42 A 298 298 0 0 1 596 215" fill="none" stroke="#f59e0b" stroke-width="2.5" opacity="0.6" stroke-linecap="round"/><path d="M 340 638 A 298 298 0 0 1 84 465" fill="none" stroke="#22c55e" stroke-width="2.5" opacity="0.5" stroke-linecap="round"/></svg>`)}`} />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}