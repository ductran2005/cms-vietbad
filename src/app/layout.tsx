import type { Metadata } from 'next';
import '../index.css';

export const metadata: Metadata = {
  title: 'Vietbad CMS',
  description: 'Hệ thống quản trị Vietbad',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        {children}
      </body>
    </html>
  );
}
