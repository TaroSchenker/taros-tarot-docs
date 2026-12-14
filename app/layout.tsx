import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Provider } from '@/components/provider';
import './global.css';

const inter = Inter({
  subsets: ['latin'],
});

export const metadata: Metadata = {
  metadataBase: new URL('https://docs.tarostarot.com'),
  title: {
    default: "Taro's Tarot Developer Documentation",
    template: "%s | Taro's Tarot Docs",
  },
  description:
    "Official developer documentation for Taro's Tarot: public keyless REST API, Streamable HTTP MCP server, CC-BY 4.0 78-card Rider-Waite-Smith dataset, embeddable widgets, and open-source SDKs.",
  robots: {
    index: true,
    follow: true,
  },
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={inter.className} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <Provider>{children}</Provider>
      </body>
    </html>
  );
}
