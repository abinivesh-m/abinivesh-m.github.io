import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], display: 'swap' })
const title = 'Abinivesh M | Electronics, Software & Applied AI'
const description = 'PromptWars 2026 Winner (₹20,000) | 2× IIT Finalist | HackerRank Campus Crew'

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL('https://abinivesh-m.github.io'),
  alternates: {
    canonical: 'https://abinivesh-m.github.io/',
  },
  applicationName: 'Abinivesh M Portfolio',
  robots: {
    index: true,
    follow: true,
  },
  verification: {
    google: 'MgbClSjssZzo1sgHdfjCF-eEpScsshqoe18WU4Otwnc',
  },
  openGraph: {
    title,
    description,
    images: [{ url: '/assets/portrait.png', width: 1024, height: 1536 }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/assets/portrait.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#07111f',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Abinivesh M',
    url: 'https://abinivesh-m.github.io/',
    description: 'Electronics and Communication Engineering student at SKCET, class of 2029.',
    sameAs: [
      'https://github.com/abinivesh-m',
      'https://www.linkedin.com/in/abinivesh-m-883052380/',
    ],
    knowsAbout: ['Embedded Systems', 'IoT', 'Wireless Communications', 'FastAPI', 'AWS', 'Python', 'PostgreSQL'],
  }

  return (
    <html lang="en" className={inter.className}>
      <body className="bg-navy text-slate-100 antialiased selection:bg-accent selection:text-white">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        {children}
      </body>
    </html>
  )
}
