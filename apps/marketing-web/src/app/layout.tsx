import type { Metadata } from 'next';
import './globals.css';
import { SiteProvider } from '@/lib/site-context';

export const metadata: Metadata = {
  title: 'IlmCloud LMS — School & College Management Platform',
  description:
    'Admissions, attendance, gradebook, fee challans, parent alerts, and online classes for schools and colleges.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col bg-canvas text-ink antialiased">
        <SiteProvider>{children}</SiteProvider>
      </body>
    </html>
  );
}
