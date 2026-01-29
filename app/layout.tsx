import './globals.css';
import { getHomeMetadata } from './lib/seo';


export const metadata = getHomeMetadata();

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="eng">
      <body>
        {children}
      </body>
    </html>
  )
}