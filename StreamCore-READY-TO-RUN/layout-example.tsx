// En tu src/app/layout.tsx envuelve así:

import { CapacitorProvider } from '@/components/CapacitorProvider';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <CapacitorProvider>{children}</CapacitorProvider>
      </body>
    </html>
  );
}