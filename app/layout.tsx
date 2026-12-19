import type { Metadata } from 'next';
import '../index.css';

export const metadata: Metadata = {
  title: 'Remove Quick — Google Review Removal, Done Right',
  description: 'Request an audit of your Google business reviews with Remove Quick.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
